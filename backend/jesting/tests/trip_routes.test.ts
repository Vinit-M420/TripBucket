import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import tripRoutes from "../../src/routes/trip.js";
import { ContentModel, TripModel } from "../../src/db/db.js";
import { errorHandler } from "../../src/middleware/error_handler.js";

process.env.JWT_SECRET = "test-secret";

const app = express();
app.use(express.json());   // trip.ts doesn't parse JSON itself, index.ts does it
app.use("/trip", tripRoutes);
app.use(errorHandler);

afterEach(() => jest.restoreAllMocks());

const userId = "507f1f77bcf86cd799439011";
const tripId = "507f1f77bcf86cd799439022";
const token = jwt.sign({ id: userId }, "test-secret");
const trip = { _id: tripId, userId, destination: "Goa" };

describe("GET /trip/public/:shareId", () => {
    test("returns the trip and its contents without a token", async () => {
        const findOne = jest.spyOn(TripModel, "findOne").mockResolvedValue(trip as any);
        const find = jest.spyOn(ContentModel, "find").mockResolvedValue([{ title: "Beach" }] as any);

        const res = await request(app).get("/trip/public/abc123");

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ trip, contents: [{ title: "Beach" }] });
        // isPublic must be in the query, or private trips would leak
        expect(findOne).toHaveBeenCalledWith({ shareId: "abc123", isPublic: true });
        expect(find).toHaveBeenCalledWith({ tripId });
    });

    test("no matching public trip gives 404", async () => {
        jest.spyOn(TripModel, "findOne").mockResolvedValue(null as any);
        const find = jest.spyOn(ContentModel, "find").mockResolvedValue([] as any);

        const res = await request(app).get("/trip/public/abc123");

        expect(res.status).toBe(404);
        expect(res.body.message).toBe("No trip found");
        expect(find).not.toHaveBeenCalled();
    });
});

describe("Trip routes need a token", () => {
    test.each([
        { method: "post",   path: "/trip" },
        { method: "get",    path: "/trip/all" },
        { method: "get",    path: `/trip/single/${tripId}` },
        { method: "put",    path: `/trip/edit/${tripId}` },
        { method: "delete", path: `/trip/delete/${tripId}` },
    ] as const)("$method $path gives 401", async ({ method, path }) => {
        const res = await request(app)[method](path);
        expect(res.status).toBe(401);
    });
});

describe("POST /trip", () => {
    test("creates a trip for the logged-in user", async () => {
        const exists = jest.spyOn(TripModel, "exists").mockResolvedValue(null as any);
        const create = jest.spyOn(TripModel, "create").mockResolvedValue({} as any);

        const res = await request(app).post("/trip").set("Authorization", token)
            .send({ destination: "  Goa  ", userId: "someone-else" });

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ message: "Trip created", destination: "Goa", userId });
        expect(exists).toHaveBeenCalledWith({ userId, destination: "Goa" });
        // The owner comes from the token, not from the body
        expect(create).toHaveBeenCalledWith(expect.objectContaining({ userId, destination: "Goa" }));
    });

    test("duplicate destination gives 409", async () => {
        jest.spyOn(TripModel, "exists").mockResolvedValue({ _id: tripId } as any);
        const create = jest.spyOn(TripModel, "create").mockResolvedValue({} as any);

        const res = await request(app).post("/trip").set("Authorization", token).send({ destination: "Goa" });

        expect(res.status).toBe(409);
        expect(create).not.toHaveBeenCalled();
    });

    test.each([
        { name: "missing",   destination: undefined,       message: "Destination is required" },
        { name: "blank",     destination: "   ",           message: "Destination is required" },
        { name: "too long",  destination: "a".repeat(51),  message: "Destination must be at most 50 characters" },
    ])("$name destination gives 400", async ({ destination, message }) => {
        const create = jest.spyOn(TripModel, "create").mockResolvedValue({} as any);

        const res = await request(app).post("/trip").set("Authorization", token).send({ destination });

        expect(res.status).toBe(400);
        expect(res.body.message).toBe(message);
        expect(create).not.toHaveBeenCalled();
    });
});

describe("GET /trip/all", () => {
    test("asks only for the logged-in user's trips", async () => {
        const find = jest.spyOn(TripModel, "find").mockResolvedValue([trip] as any);

        const res = await request(app).get("/trip/all").set("Authorization", token);

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ trips: [trip] });
        expect(find).toHaveBeenCalledWith({ userId });
    });
});

describe("GET /trip/single/:tripId", () => {
    test("returns the trip", async () => {
        const findOne = jest.spyOn(TripModel, "findOne").mockResolvedValue(trip as any);

        const res = await request(app).get(`/trip/single/${tripId}`).set("Authorization", token);

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ trip });
        expect(findOne).toHaveBeenCalledWith({ userId, _id: tripId });
    });

    test("trip not found gives 404", async () => {
        jest.spyOn(TripModel, "findOne").mockResolvedValue(null as any);
        const res = await request(app).get(`/trip/single/${tripId}`).set("Authorization", token);
        expect(res.status).toBe(404);
    });
});

describe("PUT /trip/edit/:id", () => {
    test("updates only the allowed fields", async () => {
        const updateOne = jest.spyOn(TripModel, "updateOne").mockResolvedValue({ matchedCount: 1 } as any);
        jest.spyOn(TripModel, "findOne").mockResolvedValue(trip as any);

        const res = await request(app).put(`/trip/edit/${tripId}`).set("Authorization", token)
            .send({ destination: "Goa", userId: "someone-else", shareId: "my-own-id" });

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ message: "Trip updated", trip });

        const [filter, updates] = updateOne.mock.calls[0] as any;   // TS picks the 1-argument overload of updateOne
        expect(filter).toEqual({ _id: tripId, userId });
        expect(updates).toEqual({ destination: "Goa" });   // userId and shareId were dropped
    });

    test("trip not found gives 404", async () => {
        jest.spyOn(TripModel, "updateOne").mockResolvedValue({ matchedCount: 0 } as any);
        const res = await request(app).put(`/trip/edit/${tripId}`).set("Authorization", token)
            .send({ destination: "Goa" });
        expect(res.status).toBe(404);
    });

    test("invalid field gives 400", async () => {
        const updateOne = jest.spyOn(TripModel, "updateOne").mockResolvedValue({ matchedCount: 1 } as any);
        const res = await request(app).put(`/trip/edit/${tripId}`).set("Authorization", token)
            .send({ isPublic: "yes" });
        expect(res.status).toBe(400);
        expect(updateOne).not.toHaveBeenCalled();
    });
});

describe("DELETE /trip/delete/:id", () => {
    test("deletes the trip and its contents", async () => {
        const deleteOne = jest.spyOn(TripModel, "deleteOne").mockResolvedValue({ deletedCount: 1 } as any);
        const deleteMany = jest.spyOn(ContentModel, "deleteMany").mockResolvedValue({} as any);

        const res = await request(app).delete(`/trip/delete/${tripId}`).set("Authorization", token);

        expect(res.status).toBe(200);
        expect(deleteOne).toHaveBeenCalledWith({ _id: tripId, userId });
        expect(deleteMany).toHaveBeenCalledWith({ tripId, userId });
    });

    test("trip not found gives 404 and deletes no contents", async () => {
        jest.spyOn(TripModel, "deleteOne").mockResolvedValue({ deletedCount: 0 } as any);
        const deleteMany = jest.spyOn(ContentModel, "deleteMany").mockResolvedValue({} as any);

        const res = await request(app).delete(`/trip/delete/${tripId}`).set("Authorization", token);

        expect(res.status).toBe(404);
        expect(deleteMany).not.toHaveBeenCalled();
    });
});

import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";
import jwt from "jsonwebtoken";
import contentRoutes from "../../src/routes/content.js";
import { ContentModel, TripModel } from "../../src/db/db.js";
import { errorHandler } from "../../src/middleware/error_handler.js";

process.env.JWT_SECRET = "test-secret";

const app = express();
app.use(express.json());   // content.ts doesn't parse JSON itself, index.ts does it
app.use("/content", contentRoutes);
app.use(errorHandler);

afterEach(() => jest.restoreAllMocks());

const userId = "507f1f77bcf86cd799439011";
const tripId = "507f1f77bcf86cd799439022";
const contentId = "507f1f77bcf86cd799439033";
const token = jwt.sign({ id: userId }, "test-secret");

const note = { type: "note", title: "Packing", value: "Sunscreen" };
const savedNote = { _id: contentId, userId, tripId, ...note };

describe("Content routes need a token", () => {
    test.each([
        { method: "post",   path: `/content/${tripId}` },
        { method: "put",    path: `/content/${tripId}/edit/${contentId}` },
        { method: "delete", path: `/content/${tripId}/delete/${contentId}` },
        { method: "get",    path: `/content/${tripId}/all` },
        { method: "get",    path: `/content/${tripId}/${contentId}` },
    ] as const)("$method $path gives 401", async ({ method, path }) => {
        const res = await request(app)[method](path);
        expect(res.status).toBe(401);
    });
});

describe("POST /content/:tripId", () => {
    test("adds content to the user's trip", async () => {
        const exists = jest.spyOn(TripModel, "exists").mockResolvedValue({ _id: tripId } as any);
        const create = jest.spyOn(ContentModel, "create").mockResolvedValue(savedNote as any);

        const res = await request(app).post(`/content/${tripId}`).set("Authorization", token).send(note);

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ message: "Content added to the trip", content: savedNote });
        expect(exists).toHaveBeenCalledWith({ userId, _id: tripId });
        expect(create).toHaveBeenCalledWith({ userId, tripId, ...note });
    });

    test("a trip the user doesn't own gives 404", async () => {
        jest.spyOn(TripModel, "exists").mockResolvedValue(null as any);
        const create = jest.spyOn(ContentModel, "create").mockResolvedValue({} as any);

        const res = await request(app).post(`/content/${tripId}`).set("Authorization", token).send(note);

        expect(res.status).toBe(404);
        expect(res.body.message).toBe("Trip not found");
        expect(create).not.toHaveBeenCalled();
    });

    test("missing value gives 400", async () => {
        jest.spyOn(TripModel, "exists").mockResolvedValue({ _id: tripId } as any);
        const create = jest.spyOn(ContentModel, "create").mockResolvedValue({} as any);

        const res = await request(app).post(`/content/${tripId}`).set("Authorization", token)
            .send({ type: "note" });

        expect(res.status).toBe(400);
        expect(res.body.message).toBe("Incorrect format");
        expect(create).not.toHaveBeenCalled();
    });

    test("unknown type gives 400", async () => {
        jest.spyOn(TripModel, "exists").mockResolvedValue({ _id: tripId } as any);
        const create = jest.spyOn(ContentModel, "create").mockResolvedValue({} as any);

        const res = await request(app).post(`/content/${tripId}`).set("Authorization", token)
            .send({ ...note, type: "banana" });

        expect(res.status).toBe(400);
        expect(create).not.toHaveBeenCalled();
    });
});

describe("PUT /content/:tripId/edit/:contentId", () => {
    test("updates only the allowed fields", async () => {
        const update = jest.spyOn(ContentModel, "findOneAndUpdate").mockResolvedValue(savedNote as any);

        const res = await request(app).put(`/content/${tripId}/edit/${contentId}`).set("Authorization", token)
            .send({ value: "Sunscreen", userId: "someone-else" });

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ message: "Trip Content updated", content: savedNote });

        const [filter, updates] = update.mock.calls[0]!;
        expect(filter).toEqual({ _id: contentId, userId, tripId });
        expect(updates).toEqual({ value: "Sunscreen" });   // userId was dropped
    });

    test("content not found gives 404", async () => {
        jest.spyOn(ContentModel, "findOneAndUpdate").mockResolvedValue(null as any);
        const res = await request(app).put(`/content/${tripId}/edit/${contentId}`).set("Authorization", token)
            .send({ value: "Sunscreen" });
        expect(res.status).toBe(404);
    });

    test("wrong value type gives 400", async () => {
        const update = jest.spyOn(ContentModel, "findOneAndUpdate").mockResolvedValue(savedNote as any);
        const res = await request(app).put(`/content/${tripId}/edit/${contentId}`).set("Authorization", token)
            .send({ value: 123 });
        expect(res.status).toBe(400);
        expect(update).not.toHaveBeenCalled();
    });
});

describe("DELETE /content/:tripId/delete/:contentId", () => {
    test("deletes the content", async () => {
        const remove = jest.spyOn(ContentModel, "findOneAndDelete").mockResolvedValue(savedNote as any);

        const res = await request(app).delete(`/content/${tripId}/delete/${contentId}`).set("Authorization", token);

        expect(res.status).toBe(200);
        expect(res.body.deletedContent).toEqual(savedNote);
        expect(remove).toHaveBeenCalledWith({ userId, tripId, _id: contentId });
    });

    test("content not found gives 404", async () => {
        jest.spyOn(ContentModel, "findOneAndDelete").mockResolvedValue(null as any);
        const res = await request(app).delete(`/content/${tripId}/delete/${contentId}`).set("Authorization", token);
        expect(res.status).toBe(404);
    });
});

describe("GET /content/:tripId/all", () => {
    test("returns the trip's contents", async () => {
        const find = jest.spyOn(ContentModel, "find").mockResolvedValue([savedNote] as any);

        const res = await request(app).get(`/content/${tripId}/all`).set("Authorization", token);

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ content: [savedNote] });
        expect(find).toHaveBeenCalledWith({ userId, tripId });
    });

    test("no contents gives 200 with an empty list", async () => {
        jest.spyOn(ContentModel, "find").mockResolvedValue([] as any);
        const res = await request(app).get(`/content/${tripId}/all`).set("Authorization", token);
        expect(res.status).toBe(200);
        expect(res.body).toEqual({ content: [] });
    });
});

describe("GET /content/:tripId/:contentId", () => {
    test("returns one content item", async () => {
        const findOne = jest.spyOn(ContentModel, "findOne").mockResolvedValue(savedNote as any);

        const res = await request(app).get(`/content/${tripId}/${contentId}`).set("Authorization", token);

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ content: savedNote });
        expect(findOne).toHaveBeenCalledWith({ userId, tripId, _id: contentId });
    });

    test("content not found gives 404", async () => {
        jest.spyOn(ContentModel, "findOne").mockResolvedValue(null as any);
        const res = await request(app).get(`/content/${tripId}/${contentId}`).set("Authorization", token);
        expect(res.status).toBe(404);
    });
});

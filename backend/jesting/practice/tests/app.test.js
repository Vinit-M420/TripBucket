import request from "supertest";
import app, { resetItems } from "../funcs/app.js";

beforeEach(() => resetItems());

describe("POST /items", () => {
    test("Name is missing", async () => {
        const res = await request(app).post("/items").send({});
        expect(res.status).toBe(400);
        expect(res.body.error).toBe("Name is required");
    });

    test("creates an item", async () => {
        const res = await request(app).post("/items").send({ name: "Book" });
        expect(res.status).toBe(201);
        expect(res.body).toEqual({ id: 1, name: "Book" });
    });

});

describe("GET /items/:id", () => {
    test("Creates an item and Gets it", async () => {
        const created = await request(app).post("/items").send({ name: "Book" });
        const id = created.body.id; 
        const res = await request(app).get(`/items/${id}`)
        expect(res.status).toBe(200);
        expect(res.body.id).toEqual(id);
        expect(res.body).toEqual({ id: 1, name: "Book" });
    });

    test("Get the item which id doesn't exist", async () => {
        await request(app).post("/items").send({ name: "Book" });
        const res = await request(app).get(`/items/999`)
        expect(res.status).toBe(404);
        expect(res.body.error).toEqual("Item not found");
    });

});

// DELETE /items/:id returns 204, and a GET afterwards returns 404.
// DELETE /items/999 returns 404.

describe("DELETE /items/:id", () => {
    test("deletes an item", async () => {
        const created = await request(app).post("/items").send({ name: "Book" });
        const id = created.body.id;

        const deleted = await request(app).delete(`/items/${id}`);
        expect(deleted.status).toBe(204);

        const fetched = await request(app).get(`/items/${id}`);
        expect(fetched.status).toBe(404);
    });

        test("returns 400 when updating with no name", async () => {
        const created = await request(app).post("/items").send({ name: "Book" });

        const res = await request(app).delete(`/items/999`);
        expect(res.status).toBe(404);
    });
})

describe("PUT /items/:id", () => {
    test("Updating an item", async () => {
        const created = await request(app).post("/items").send({ name: "Book" });
        const id = created.body.id; 
        const res = await request(app).put(`/items/${id}`).send({ name: "Book1" });
        expect(res.status).toBe(200);
        expect(res.body.name).toEqual("Book1");
    });

    test("Updating the item which id doesn't exist", async () => {
        await request(app).post("/items").send({ name: "Book" });
        const res = await request(app).put(`/items/999`).send({ name:'Book2' });
        expect(res.status).toBe(404);
        expect(res.body.error).toEqual("Item not found");
    });

    test("Updating the item with no name", async () => {
        await request(app).post("/items").send({ name: "Book" });
        const res = await request(app).put(`/items/1`).send({name : ''});
        expect(res.status).toBe(400);
        expect(res.body.error).toEqual("Name is required");
    });
})
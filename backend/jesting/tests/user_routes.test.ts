import { jest } from "@jest/globals";
import express from "express";
import request from "supertest";
import router from "../../src/routes/user.js";
import { UserModel } from "../../src/db/db.js";
import { errorHandler } from "../../src/middleware/error_handler.js";
import { UserSignupSchema } from "../../src/schemas/user_schema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "test-secret";


const app = express();
app.use("/user", router);
app.use(errorHandler);   // turns thrown errors into 400/403/...

afterEach(() => jest.restoreAllMocks());

const user = { firstName: "Vinit", email: 'vinit@test.com', password: "hahaHA@123" }

describe("POST /signup", () => {
    const messagesFor = (password: unknown) => {
        const result = UserSignupSchema.safeParse({ ...user, password });
        return result.error?.issues.map((i) => i.message) ?? [];
    };

    test.each([
        { password: undefined,                message: "Password is required" },
        { password: "Abc@123",                message: "Password must be at least 8 characters" },
        { password: "Aa1@" + "a".repeat(69),  message: "Password must be at most 72 characters" },
        { password: "hello@123",              message: "Password must contain an uppercase letter" },
        { password: "HELLO@123",              message: "Password must contain a lowercase letter" },
        { password: "Hello@world",            message: "Password must contain a number" },
        { password: "Hello1234",              message: "Password must contain a special character" },
        ])("rejects password: $message", ({ password, message }) => {
        expect(messagesFor(password)).toEqual([message]);
    });

    test("empty password returns every failed rule", () => {
        expect(messagesFor("")).toEqual([
            "Password must be at least 8 characters",
            "Password must contain an uppercase letter",
            "Password must contain a lowercase letter",
            "Password must contain a number",
            "Password must contain a special character",
        ]);
    });

    test.each([
        { name: "8 characters",  password: "Abcde@12" },
        { name: "72 characters", password: "Aa1@" + "a".repeat(68) },
        ])("accepts password with exactly $name", ({ password }) => {
        expect(messagesFor(password)).toEqual([]);
    });


    test("rejects a duplicate email", async () => {
        jest.spyOn(UserModel, "exists").mockResolvedValue({ _id: 1} as any);
        const created = jest.spyOn(UserModel, "create").mockResolvedValue({} as any);
        const res = await request(app).post("/user/signup").send(user);

        expect(res.status).toBe(403);
        expect(res.body.message).toBe("You are already signed up");
        expect(created).not.toHaveBeenCalled();
    });

    test("New user creation", async () => {
        jest.spyOn(UserModel, "exists").mockResolvedValue(null as any);
        jest.spyOn(UserModel, "create").mockResolvedValue({} as any);
        const res = await request(app).post("/user/signup").send(user);
        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual({ message: "User created Successfully" });
        expect(res.body.message).toContain("User created Successfully");
    })

    test("check if password is hashed", async () => {
        jest.spyOn(UserModel, "exists").mockResolvedValue(null as any);
        const created = jest.spyOn(UserModel, "create").mockResolvedValue({} as any);
        await request(app).post("/user/signup").send(user);
        // 4. Get the object the route passed to create
        const saved = created.mock.calls[0]![0] as any;

        expect(saved.password).not.toBe(user.password);
        expect(await bcrypt.compare(user.password, saved.password)).toBe(true);
        
    })
});

describe("POST /login", () => {
    // A wrong password and an unknown email give the same 401 message
    test("Same Invalid email/password error message", async () => {
        const findOne = jest.spyOn(UserModel, "findOne");
        const credentials = { email: user.email, password: user.password };

        // Case 1: no account has this email
        findOne.mockResolvedValueOnce(null as any);
        const unknownEmail = await request(app).post("/user/login").send(credentials);

        // Case 2: the account exists, but its password is a different one
        const otherHash = await bcrypt.hash("Different@123", 4);
        findOne.mockResolvedValueOnce({ _id: "507f1f77bcf86cd799439011", password: otherHash } as any);
        const wrongPassword = await request(app).post("/user/login").send(credentials);

        expect(unknownEmail.status).toBe(401);
        expect(unknownEmail.body.message).toBe("Invalid email or password");

        expect(wrongPassword.status).toBe(401);
        expect(wrongPassword.body).toEqual(unknownEmail.body);
    })
});

describe("PATCH /user/forgotpass", () => {
    // Another user's email is rejected
    // forgotpass takes email and password
    // first we need find the user using email given, if true we update the password.
    
    const myId = "507f1f77bcf86cd799439011";
    const otherId = "507f1f77bcf86cd799439099";
    const token = jwt.sign({ id: myId }, "test-secret");

    test("unknown mail to give 404", async () => {
        jest.spyOn(UserModel, "findOne").mockResolvedValueOnce(null as any);
        const unknownEmail = await request(app).patch("/user/forgotpass").set("Authorization" , token).send(user);

        expect(unknownEmail.status).toBe(404);
        expect(unknownEmail.body.message).toBe("No user found with the provided email.")
    });

    test("another user's email is rejected", async () => {
        const updateOne = jest.fn<() => Promise<any>>().mockResolvedValue({});
        jest.spyOn(UserModel, "findOne").mockResolvedValueOnce({ _id: otherId, updateOne } as any);
        const otherUser = await request(app).patch("/user/forgotpass").set("Authorization" , token)
            .send({ email: "someone@a.com", password: user.password });
        
        expect(otherUser.status).toBe(403);
        expect(updateOne).toHaveBeenCalledTimes(0);

    });

    test("user can reset their own password", async () => {
        const updateOne = jest.fn<(update: { password: string }) => Promise<any>>().mockResolvedValue({});
        jest.spyOn(UserModel, "findOne").mockResolvedValueOnce({ _id: myId, updateOne } as any);
        const res = await request(app).patch("/user/forgotpass").set("Authorization" , token)
            .send({ email: user.email, password: user.password });

        expect(res.status).toBe(200);
        expect(res.body.message).toBe("Updated your password");
        expect(updateOne).toHaveBeenCalledTimes(1);

        // The new password is saved as a hash, not as plain text
        const saved = updateOne.mock.calls[0]![0];
        expect(saved.password).not.toBe(user.password);
        expect(await bcrypt.compare(user.password, saved.password)).toBe(true);
    });
    

});

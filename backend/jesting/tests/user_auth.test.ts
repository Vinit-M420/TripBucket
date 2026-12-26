// Why: it protects 13 of the 16 routes. 
// Mock: fake req, res and next; sign real tokens with a test JWT_SECRET.
// - Cases: valid token sets userId and calls next; missing header gives 401; 
// garbage token gives 401; expired token gives 401; next isn't called on failure

import {userAuth} from "../../src/middleware/user_auth.js"
import { jest } from "@jest/globals";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "test-secret";

function createMocks(token?: string) {
    const req: any = { headers: { authorization: token } };
    const res: any = {
        status: jest.fn().mockReturnThis(),   // returns res, so .json() can chain
        json: jest.fn().mockReturnThis(),
    };
    const next = jest.fn();
    return { req, res, next };
}

describe("User Auth testing", () => {
    test("valid token sets userId and calls next", () => {
        const token = jwt.sign({ id : "vinit"}, "test-secret");
        const {req, res, next} = createMocks(token);

        userAuth(req, res, next);
        expect(req.userId).toBe("vinit");
        expect(next).toHaveBeenCalledTimes(1);
        expect(res.status).not.toHaveBeenCalled();
    });

    test("missing Auth header", () => {
        const {req, res, next} = createMocks();
        userAuth(req, res, next);
        expect(req.userId).toBeUndefined();
        expect(next).toHaveBeenCalledTimes(0);
        expect(res.status).toHaveBeenCalledWith(401);
    })

    test("Garbage token", () => {
        const {req, res, next} = createMocks("not-a-secret");

        userAuth(req, res, next);
        expect(next).toHaveBeenCalledTimes(0);
        expect(res.json).toHaveBeenCalledWith({message: "Forbidden: Invalid User"})
        expect(res.status).toHaveBeenCalledWith(401);
    })

    test("Token signed with wrong secret", () => {
        const token = jwt.sign({ id : "vinit"}, "wrong-secret");
        const {req, res, next} = createMocks(token);

        userAuth(req, res, next);
        expect(next).not.toHaveBeenCalled();
        expect(req.userId).toBeUndefined();
        expect(res.json).toHaveBeenCalledWith({message: "Forbidden: Invalid User"})
        expect(res.status).toHaveBeenCalledWith(401);
    })

    //expired token gives 401; next isn't called on failure

    test("Expired token", () => {
        const token = jwt.sign({ id: "vinit" }, "test-secret", { expiresIn: "-1h" });
        const { req, res, next } = createMocks(token);

        userAuth(req, res, next);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({ message: "Forbidden: Invalid User" });
        expect(next).not.toHaveBeenCalled();
        expect(req.userId).toBeUndefined();
    });

})
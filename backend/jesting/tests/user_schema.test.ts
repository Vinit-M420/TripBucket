import { UserSignupSchema } from "../../src/schemas/user_schema.js"

const validUser = {
  firstName: "Asha",
  email: "asha@example.com",
  password: "Secret@123",
};

describe("Signup tests", () => {

    test("Perfect user", () => {
        const result = UserSignupSchema.safeParse(validUser);
        expect(result.success).toBe(true);
    })

    test("trimming of firstname", () => {
        const result = UserSignupSchema.safeParse({...validUser, firstName: "    Asha  "});
        expect(result.success).toBe(true);
        expect(result.data?.firstName).toEqual("Asha");
    })

    test("Invalid email", () => {
        const result = UserSignupSchema.safeParse({...validUser, email: "asha@12.com    "});
        expect(result.success).toBe(false);
        expect(result.error?.issues).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ message: "Invalid email format" }),
            ])
        );
    })


    test("rejects a password with no uppercase letter", () => {
        const result = UserSignupSchema.safeParse({ ...validUser, password : "secret@123"});
        expect(result.success).toBe(false);
        expect(result.error?.issues).toHaveLength(1);
        expect(result.error?.issues).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ message: "Password must contain an uppercase letter" }),
            ])
        );
    });

})

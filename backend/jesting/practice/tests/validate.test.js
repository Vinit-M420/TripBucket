const { validateItem } = require("../funcs/validate").default;

describe("validateItem", () => {
    test("item check", () => {
        expect(validateItem({ name: "Book", price: 100 })).toBe(true)
    });
    
    test("name is required", () => {
        expect(() => validateItem({price: 10})).toThrow("Name is required")
    });


    test.each([-10, 0, undefined])("throws if price is %s", (price) => {
        expect(() => validateItem({ name: "Book", price })).toThrow("Price must be positive");
    });

});

// It returns true for { name: "Book", price: 100 }.
// It throws "Name is required" if the name is missing.
// It throws "Price must be positive" if the price is 0 or less.
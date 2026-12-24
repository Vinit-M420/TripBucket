import { get } from "http";
import cart from "../funcs/cart";
const { getTotal, addItem, removeItem } = cart;

// removeItem
// Removes the right item
// Throws for an unknown id

// getTotal
// Returns the correct total for two items
// Returns 0 for an empty cart
// Handles decimals, such as prices 0.1 and 0.2 with qty 1 each

describe("Cart testing", () => {
    let cart;

    beforeEach(() => {
        cart = [{ id: 1, name: "Pen", price: 10, qty: 2 }];
    });

    test("adding new item to cart", () => {
        const book = { id: 2, name: "Book", price: 50, qty: 1 }; // Arrange
        const result = addItem(cart, book); 
        expect(result).toEqual([{ id: 1, name: "Pen", price: 10, qty: 2 }, book]);
    });

    test("increase qty of same id", () => {
        const pen = { id: 1, name: "Pen", price: 10, qty: 3 };
        const result = addItem(cart, pen); 
        expect(result).toHaveLength(1);
        expect(result[0].qty).toEqual(5);
    })

    test("correct id removal", () => {
        const result = removeItem(cart, 1);
        expect(result).toEqual([]);
    });
    test("incorrect id throws an error", () => {
        expect(() => removeItem(cart, 3)).toThrow("Item not found");
    });

    test("correct total", () => {
    const items = [...cart, { id: 2, name: "Book", price: 50, qty: 1 }];
    expect(getTotal(items)).toBe(70); // 20 + 50
    });


    test("if cart is empty", () => {
        const empty = [];
        expect(getTotal(empty)).toEqual(0);
    });

    test("decimal addition", () => {
        const cartItems = [{ id: 1, name: "Pen", price: 0.2, qty: 20 }, { id: 2, name: "Pencil", price: 0.1, qty: 10 }]
        const result = getTotal(cartItems);
        expect(result).toEqual(5);
    })
});
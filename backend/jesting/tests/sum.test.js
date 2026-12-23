const { sum } = require("../funcs/sum.js");

describe("sum", () => {
    test("sum 2 positive nums", () => {
        expect(sum(2,3)).toEqual(5);
    });

    test("handles negative nums", () => {
        expect(sum(-5,-2)).toEqual(-7);
    });

    test("handles one negative and one positive num", () => {
        expect(sum(5,-2)).toBe(3);
    });
});
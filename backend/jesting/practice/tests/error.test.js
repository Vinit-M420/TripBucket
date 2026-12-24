function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}

test("throws on zero", () => {
  expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
});
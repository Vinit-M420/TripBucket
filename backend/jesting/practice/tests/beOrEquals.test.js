test("toBe vs toEqual", () => {
  const user = { name: "Asha" };

  expect(user).toBe(user);                   // pass: same reference
  expect(user).not.toBe({ name: "Asha" });   // different object in memory
  expect(user).toEqual({ name: "Asha" });    // pass: same contents
});
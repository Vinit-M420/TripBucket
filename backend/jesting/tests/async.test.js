const getUser = require("../funcs/async")


test("returns a user", async () => {
    const user = await getUser(1);
    expect(user).toEqual({"id": 1, "name": "Asha"})
})

test("same check with resolves", async () => {
    await expect(getUser(1)).resolves.toHaveProperty("name", "Asha");
})

test("rejects without an ID", async () => {
  await expect(getUser()).rejects.toThrow("ID required");
});
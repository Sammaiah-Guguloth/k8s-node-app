const add = require("./math");

test("adds 2 + 3 to equal 5", () => {
  expect(add(2, 5)).toBe(5);
});

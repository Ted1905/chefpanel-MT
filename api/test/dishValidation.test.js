const { test } = require("node:test");
const assert = require("node:assert/strict");
const { validateDish } = require("../dishValidation");

const dish = {
  name: "Coffee",
  description: "Fresh coffee",
  category: "Beverages",
  calories: 2,
  waiting_time: 5,
  price: 3.5,
  image: "https://example.com/coffee.jpg",
  is_active: true
};

test("accepts typed numeric dish fields", () => {
  const result = validateDish(dish);
  assert.equal(result.error, undefined);
  assert.equal(result.data.price, 3.5);
  assert.equal(result.data.calories, 2);
  assert.equal(result.data.waiting_time, 5);
});

test("rejects prices stored as strings", () => {
  assert.match(validateDish({ ...dish, price: "3.50" }).error, /Price/);
  assert.match(validateDish({ ...dish, price: "€3.50" }).error, /Price/);
});

test("rejects invalid precision and negative values", () => {
  assert.match(validateDish({ ...dish, price: 3.333 }).error, /Price/);
  assert.match(validateDish({ ...dish, calories: -2 }).error, /Calories/);
  assert.match(validateDish({ ...dish, waiting_time: 0 }).error, /Waiting time/);
  assert.match(validateDish({ ...dish, waiting_time: 2.5 }).error, /Waiting time/);
});

test("validates required text and image URLs", () => {
  assert.match(validateDish({ ...dish, name: "  " }).error, /Name/);
  assert.match(validateDish({ ...dish, image: "javascript:alert(1)" }).error, /Image/);
  assert.equal(validateDish({ ...dish, name: " Coffee " }).data.name, "Coffee");
});

test("preserves explicit inactive status", () => {
  assert.equal(validateDish({ ...dish, is_active: false }).data.is_active, false);
});

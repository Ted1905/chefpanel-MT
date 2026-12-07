const fs = require("node:fs");
const path = require("node:path");

const filename = process.env.CHEFPANEL_DATA_FILE || path.join(__dirname, "data", "dishes.json");

function loadDishes(fallback) {
  if (!fs.existsSync(filename)) return fallback;
  const parsed = JSON.parse(fs.readFileSync(filename, "utf8"));
  if (!Array.isArray(parsed)) throw new Error("Invalid dishes data file");
  return parsed;
}

function saveDishes(dishes) {
  const directory = path.dirname(filename);
  fs.mkdirSync(directory, { recursive: true });
  const temporary = filename + ".tmp";
  fs.writeFileSync(temporary, JSON.stringify(dishes, null, 2), "utf8");
  fs.renameSync(temporary, filename);
}

module.exports = { loadDishes, saveDishes };

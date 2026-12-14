const { randomUUID } = require('node:crypto');

const daytimes = new Set(['morning', 'lunch', 'dinner', 'always']);

function validateDish(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('A dish object is required.');
  const { name, description, category, price, calories, waiting_time, is_active, image } = input;
  const daytime = input.daytime || 'always';
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 150) throw new Error('Name must contain 1-150 characters.');
  if (typeof description !== 'string' || description.length > 2000) throw new Error('Description must contain at most 2000 characters.');
  if (typeof category !== 'string' || !category.trim() || category.trim().length > 100) throw new Error('Category must contain 1-100 characters.');
  if (!daytimes.has(daytime)) throw new Error('Invalid daytime.');
  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0 || price > 100000 || Math.abs(price * 100 - Math.round(price * 100)) > 1e-7) throw new Error('Price must be a non-negative number with at most two decimal places.');
  if (typeof calories !== 'number' || !Number.isFinite(calories) || calories < 0 || calories > 100000) throw new Error('Calories must be a non-negative number.');
  if (!Number.isInteger(waiting_time) || waiting_time < 0 || waiting_time > 1440) throw new Error('Waiting time must be a whole number from 0 to 1440 minutes.');
  if (typeof is_active !== 'boolean') throw new Error('Active status must be true or false.');
  if (typeof image !== 'string' || image.length > 3000) throw new Error('Invalid image URL.');
  if (image.trim()) {
    let url;
    try { url = new URL(image); } catch { throw new Error('Image must be a valid HTTP(S) URL.'); }
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Image must be a valid HTTP(S) URL.');
  }
  return { name: name.trim(), description: description.trim(), category: category.trim(), price, calories, waiting_time, daytime, is_active, image: image.trim() };
}

function createStore(seed = []) {
  const dishes = seed.map(d => ({ ...validateDish(d), _id: d._id }));
  const indexOf = id => dishes.findIndex(d => String(d._id) === String(id));
  return {
    all: () => dishes.slice().reverse().map(d => ({ ...d })),
    get(id) { const i = indexOf(id); return i < 0 ? null : { ...dishes[i] }; },
    save(input) {
      const dish = validateDish(input);
      if (input._id === undefined || input._id === null) {
        const saved = { ...dish, _id: randomUUID(), _Created: new Date().toISOString(), _Changed: null };
        dishes.push(saved);
        return { created: true, data: { ...saved } };
      }
      const i = indexOf(input._id);
      if (i < 0) return null;
      dishes[i] = { ...dish, _id: dishes[i]._id, _Created: dishes[i]._Created || null, _Changed: new Date().toISOString() };
      return { created: false, data: { ...dishes[i] } };
    },
    remove(id) { const i = indexOf(id); if (i < 0) return false; dishes.splice(i, 1); return true; }
  };
}

module.exports = { validateDish, createStore };

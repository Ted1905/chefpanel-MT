const validText = (value, limit) => typeof value === "string" ? value.trim().slice(0, limit) : "";

function validateDish(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { error: "A valid dish object is required." };
  }

  const name = validText(payload.name, 120);
  const description = validText(payload.description, 2000);
  const category = validText(payload.category, 80);
  const image = validText(payload.image, 2000);
  const daytime = validText(payload.daytime, 40);

  if (!name || !category) {
    return { error: "Name and category are required." };
  }

  if (image) {
    try {
      const url = new URL(image);
      if (url.protocol !== "https:" && url.protocol !== "http:") {
        return { error: "Image must use HTTP or HTTPS." };
      }
    } catch (error) {
      return { error: "Image must be a valid URL." };
    }
  }

  if (typeof payload.price !== "number" || !Number.isFinite(payload.price) || payload.price < 0 || Math.abs(payload.price * 100 - Math.round(payload.price * 100)) > 0.000001) {
    return { error: "Price must be a non-negative number with at most two decimal places." };
  }

  if (typeof payload.calories !== "number" || !Number.isFinite(payload.calories) || payload.calories < 0) {
    return { error: "Calories must be a non-negative number." };
  }

  if (!Number.isInteger(payload.waiting_time) || payload.waiting_time < 1) {
    return { error: "Waiting time must be a positive integer in minutes." };
  }

  if (payload.is_active !== undefined && typeof payload.is_active !== "boolean") {
    return { error: "Active status must be true or false." };
  }

  return {
    data: {
      name,
      description,
      category,
      calories: payload.calories,
      waiting_time: payload.waiting_time,
      price: Number(payload.price.toFixed(2)),
      daytime,
      is_active: payload.is_active !== false,
      image
    }
  };
}

module.exports = { validateDish };

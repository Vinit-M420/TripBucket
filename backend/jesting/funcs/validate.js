function validateItem(item) {
  if (!item.name) {
    throw new Error("Name is required");
  }
  if (typeof item.price !== "number" || item.price <= 0) {
    throw new Error("Price must be positive");
  }
  return true;
}

module.exports = { validateItem };



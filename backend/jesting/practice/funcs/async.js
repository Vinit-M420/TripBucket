const getUser = async (id) => {
  if (!id) throw new Error("ID required");
  return { id, name: "Asha" };
};

module.exports = getUser;
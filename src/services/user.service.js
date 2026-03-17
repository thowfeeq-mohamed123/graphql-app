const User = require("../models/user.model");

exports.getUsers = () => User.findAll();

exports.getUserById = (id) => User.findByPk(id);

exports.createUser = (data) => User.create(data);

exports.updateUser = async (id, data) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");
  return user.update(data);
};

exports.deleteUser = async (id) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error("User not found");
  await user.destroy();
  return "User deleted";
};

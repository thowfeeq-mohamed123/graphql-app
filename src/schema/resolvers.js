const userService = require("../services/user.service");

module.exports = {
  Query: {
    users: () => userService.getUsers(),
    user: (_, { id }) => userService.getUserById(id),
  },

  Mutation: {
    createUser: (_, args) => userService.createUser(args),
    updateUser: (_, { id, ...data }) => userService.updateUser(id, data),
    deleteUser: (_, { id }) => userService.deleteUser(id),
  },
};

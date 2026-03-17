const { gql } = require("apollo-server-express");

module.exports = gql`
  type User {
    id: Int
    name: String
    email: String
    password: String
    isActive: String
  }

  type Query {
    users: [User]
    user(id: Int!): User
  }

  type Mutation {
    createUser(name: String!, email: String!, password: String!): User
    updateUser(id: Int!, name: String, email: String, password: String): User
    deleteUser(id: Int!): String
  }
`;

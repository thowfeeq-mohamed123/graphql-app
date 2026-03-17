require("dotenv").config();

const express = require("express");
const { ApolloServer } = require("apollo-server-express");
const rateLimit = require("express-rate-limit");

const sequelize = require("./src/config/db");
const typeDefs = require("./src/schema/typeDefs");
const resolvers = require("./src/schema/resolvers");

// REST routes
const userRoutes = require("./src/routes/user.route");

async function startServer() {
  const app = express();

  const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 3,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
      res.status(429).json({
        message: "Too many requests, slow down!",
      });
    },
  });

  app.use(limiter);

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  await sequelize.sync();

  // For REST
  app.use("/api", userRoutes);

  app.listen(process.env.PORT, () => {
    console.log(
      `Server running at http://localhost:${process.env.PORT}/graphql`,
    );
  });
}

startServer();

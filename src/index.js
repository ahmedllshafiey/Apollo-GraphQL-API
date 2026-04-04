import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "../data/schema.js";
import { resolvers } from "../data/resolver.js";
import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT || 8080;
const BASE_URL = process.env.BASE_URL;

// Initiating server instance
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Fire up the server
const { url } = await startStandaloneServer(server, {
  listen: { port: PORT },
});

console.log(`Server is running on ${BASE_URL}${PORT}`);

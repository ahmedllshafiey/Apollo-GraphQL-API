import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { resolvers } from "../data/resolver.js";
import { connectToDB } from "../data/db.js";
import "../config/env.js";
import { readFileSync } from "fs";
import { gql } from "graphql-tag";

const PORT = process.env.PORT || 8080;
const BASE_URL = process.env.BASE_URL;

const typeDefs = gql(readFileSync("./data/typeDefs.graphql", "utf-8"));

// Initiating server instance
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

await connectToDB();

// Fire up the server
const { url } = await startStandaloneServer(server, {
  listen: { port: PORT },
});

console.log(`Server is running on ${BASE_URL}${PORT}`);

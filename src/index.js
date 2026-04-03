import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "../data/schema.js";
import { stories } from "../stories.js";

const PORT = 3030;
const BASE_URL = "http://localhost:";

function createStory(
  id,
  { name, description, votedStatus, metadata, ageRating },
) {
  return {
    id,
    name,
    description,
    votedStatus,
    metadata,
    ageRating,
  };
}
const storiesDB = [...stories];

// Resolvers methods that resolve or response to queries
const resolvers = {
  Query: {
    stories: () => storiesDB,
  },
  Mutation: {
    createStoryMut: (_, { input }) => {
      const id = crypto.randomUUID();

      const newStory = {
        id,
        ...input,
      };

      storiesDB.push(newStory);
      return newStory;
    },
  },
};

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

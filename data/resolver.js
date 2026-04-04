import { stories } from "../store/stories.js";

export function createStory(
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
export const storiesDB = [...stories];

// Resolvers methods that resolve or response to queries
export const resolvers = {
  Query: {
    getStory: (_, { id }) => {
      return createStory(id, storiesDB[i]);
    },
    getAllStories: () => storiesDB,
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

import { Stories } from "./db.js";

export const resolvers = {
  Query: {
    getStory: async (_, { id }) => {
      const story = await Stories.findById(id);
      return story;
    },

    getAllStories: async () => {
      return await Stories.find();
    },
  },

  Mutation: {
    createStoryMut: async (_, { input }) => {
      const newStory = new Stories({
        ...input,
      });

      await newStory.save();
      return newStory;
    },

    updateStoryMut: async (_, { id, input }) => {
      const updatedStory = await Stories.findOneAndUpdate(
        { _id: id },
        { $set: input },
        { new: true },
      );
      return updatedStory;
    },

    deleteStoryMut: async (_, { id }) => {
      await Stories.findByIdAndDelete(id);
      return "Deleted Successfully";
    },
  },
};

export const typeDefs = `
    type Story {
        id: ID
        name: String
        description: String
        votedStatus: Boolean
        metadata: [Meta]!
        ageRating: Int
    }

    type Meta {
        theme: String
        genre: String
    }

    input MetaInput {
        theme: String
        genre: String
    }

    input StoryInput {
        name: String
        description: String
        votedStatus: Boolean
        metadata: [MetaInput]!
        ageRating: Int
    }

    type Query {
        getStory(id: ID) : Story
        getAllStories: [Story!]!
    }

    type Mutation {
        createStoryMut(input: StoryInput): Story
    }

`;

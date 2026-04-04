# Apollo GraphQL Stories API

A **GraphQL API** for managing stories with metadata, built with **Apollo Server**, **MongoDB**, and **Mongoose**. This project supports CRUD operations, including creating, updating, deleting, and querying stories.

---

## 🛠 Features

- ✅ **GraphQL Queries**
  - `getAllStories` – Retrieve all stories
  - `getStory(id: ID!)` – Retrieve a story by ID
- ✅ **GraphQL Mutations**
  - `createStoryMut(input: StoryInput!)` – Create a new story
  - `updateStoryMut(id: ID!, input: UpdateStoryInput!)` – Update a story
  - `deleteStoryMut(id: ID!)` – Delete a story
- ✅ **MongoDB Integration** with Mongoose
- ✅ **Environment Configuration** using `.env`
- ✅ **Modular Schema & Resolvers**
- ✅ Schema stored in **`.graphql` files** for better maintainability

---

## 📁 Project Structure

```

apollo_graphql/
│
├─ src/
│ ├─ config/
│ │ └─ env.js # Loads environment variables
│ ├─ data/
│ │ ├─ db.js # Mongoose connection and models
│ │ ├─ resolver.js # GraphQL resolvers
│ │ └─ typeDefs.graphql # GraphQL schema
│ └─ index.js # Entry point, Apollo server
│
├─ .env # Environment variables
├─ package.json
└─ README.md

```

---

## ⚙️ Installation

1. **Clone the repo**

```bash
git clone https://github.com/yourusername/apollo-graphql-stories.git
cd apollo-graphql-stories
```

2. **Install dependencies**

```bash
npm install
```

3. **Setup `.env` file**
   Create a `.env` in the project root:

```env
PORT=8080
DB_URL=mongodb://localhost:27017/storiesDB
BASE_URL=http://localhost:
```

4. **Start the server**

```bash
npm start
```

You should see:

```
DB connection established successfully
Server is running on http://localhost:8080
```

---

## 📝 Example Queries & Mutations

### Query: Get all stories

```graphql
query {
  getAllStories {
    id
    name
    description
    votedStatus
    metadata {
      theme
      genre
    }
    ageRating
  }
}
```

### Mutation: Create a story

```graphql
mutation {
  createStoryMut(
    input: {
      name: "New Story"
      description: "Start of the journey"
      votedStatus: true
      metadata: [{ theme: "History", genre: "Sci-Fi" }]
      ageRating: 10
    }
  ) {
    id
    name
  }
}
```

### Mutation: Update a story

```graphql
mutation {
  updateStoryMut(id: "YOUR_STORY_ID", input: { votedStatus: false }) {
    name
    votedStatus
  }
}
```

### Mutation: Delete a story

```graphql
mutation {
  deleteStoryMut(id: "YOUR_STORY_ID")
}
```

---

## 📦 Dependencies

- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- [Mongoose](https://mongoosejs.com/)
- [MongoDB](https://www.mongodb.com/)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [graphql-tag](https://www.npmjs.com/package/graphql-tag)

---

## 🔒 Environment Variables

| Variable   | Description                         |
| ---------- | ----------------------------------- |
| `PORT`     | Server port (default: 8080)         |
| `DB_URL`   | MongoDB connection string           |
| `BASE_URL` | Base URL for logging/debug messages |

---

## ⚡ Notes

- Use **absolute paths** for reading `.graphql` files to avoid `ENOENT` errors:

```js
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const typeDefs = gql(
  readFileSync(join(__dirname, "data", "typeDefs.graphql"), "utf-8"),
);
```

- Always use `$set` for partial updates in Mongoose:

```js
await Stories.findByIdAndUpdate(id, { $set: input }, { new: true });
```

- Keep `.env` out of version control for security.

---

## 📌 Future Improvements

- Add **authentication (JWT / OAuth2)**
- Add **validation layer** (Joi or Zod) for inputs
- Add **pagination and filtering** for queries
- Split schema and resolvers by feature/module for larger apps

---

## 📝 License

MIT License © **Ahmed Sayed**

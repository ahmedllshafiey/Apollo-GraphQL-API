import { createServer } from "node:http";

const PORT = 3030;

const server = createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.end("Simple Node Server");
  }
});

server.listen(PORT, () =>
  console.log(`Server is running on http://localhost:${PORT}`),
);

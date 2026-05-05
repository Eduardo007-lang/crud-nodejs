import { randomUUID } from "node:crypto";
import { Database } from "./database.js";
import { Json } from "./middleware/json.js";
import { buildRoutePath } from "./utils/build-route-path.js";

const db = new Database();

export const routes = [
  {
    method: "GET",
    path: buildRoutePath("/tasks"),
    handler: async (req, res) => {
      const { title, description } = req.query;

      const search = {
        title,
        description,
      };
      const tasks = db.select("tasks", search);

      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(200)
        .end(JSON.stringify(tasks));
    },
  },
  {
    method: "POST",
    path: buildRoutePath("/tasks"),
    handler: async (req, res) => {
      const { title, description } = req.body;
      const date = new Date();
      let dateLocal = date.toLocaleDateString("pt-BR");

      const tasks = {
        id: randomUUID(),
        title,
        description,
        created_at: dateLocal,
        update_at: null,
        completed_at: null,
      };

      db.insert("tasks", tasks);

      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(201)
        .end('{"message": "Task criada com sucesso!!"}');
    },
  },
];

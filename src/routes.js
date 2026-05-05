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
  {
    method: "PUT",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {
      const { id } = req.params
      const { title, description } = req.body

      //Verificar se o id existe
      const task = db.select("tasks", { id })[0]

      if(!task){
        return res.writeHead(404).end("Task não encontrada!!");
      }

      let update_at = new Date();
      let update_at_local = update_at.toLocaleDateString("pt-BR");

      db.update('tasks', id, {
        title,
        description,
        update_at: update_at_local,
        completed_at: null

      })

      return res.writeHead(204).end(JSON.stringify({ message: "Task atualizada com sucesso!!" }));
    } 
  },
  {
    method: "DELETE",
    path: buildRoutePath("/tasks/:id"),
    handler: (req, res) => {

      const { id } = req.params

      //Verificar se o id existe
      const task = db.select("tasks", { id })[0]

      if(!task){
        return res.writeHead(404).end(JSON.stringify({ message: "Task não encontrada!!" }));
      }

      db.delete('tasks', id)

      return res.writeHead(204).end(JSON.stringify({ message: "Task deletada com sucesso!!" }));
    } 
  }


];

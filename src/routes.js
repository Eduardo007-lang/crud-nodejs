import { randomUUID } from 'node:crypto';
import { Database } from './database.js';


const db = new Database();

export const routes = [
  {
    method: "GET",
    path:"/tasks",
    handler: async (req, res) => {

      const tasks = db.select("tasks");

      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(200)
       .end(JSON.stringify(tasks));
    },

  },
  {
    method: "POST",
    path:"/tasks",
    handler: async (req, res) => {
      console.log(req.body)
      const { title, description } = req.body;
      const date = new Date();
      let dateLocal = date.toLocaleDateString('pt-BR');
    
      const tasks = { id: randomUUID(), title, description,  created_at: dateLocal, update_at: null, completed_at: null };

      db.insert("tasks", tasks);

      return res
        .setHeader("Content-Type", "application/json")
        .writeHead(201)
       .end('{"message": "Task criada com sucesso!!"}');
    },
  },
];
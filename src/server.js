import http from "node:http";
import { Json } from "./middleware/json.js";
import { routes } from "./routes.js";
import { extractQueryParams } from "./utils/extract-query-params.js";

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  await Json(req, res);

  // Verifica se o método e a rota correspondem
  // metodo test para verificar se a url corresponde a rota, usando expressões regulares
  const route = routes.find((route) => {
    return route.method === method && route.path.test(url);
  });

  if (route) {
    const routeParams = req.url.match(route.path);

    const { query, ...params } = routeParams.groups;

    req.params = params;
    req.query = query ? extractQueryParams(query) : {};

    return route.handler(req, res);
  }

  return res.writeHead(404).end("rota não encontrada");
});

server.listen(3333, () => {
  console.log("Servidor rodando na porta 3333");
});

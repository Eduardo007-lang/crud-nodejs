import http from 'node:http'
import {Json} from './utils/middleware/json.js'
import { routes } from './routes.js'
const server = http.createServer(async (req, res) => {
  const {method, url} = req 
  
  await Json(req, res)


  if(req.body === null){
    res.writeHead(400)
    return res.end('Erro: O JSON enviado é inválido ou malformado!')
  }

  const route = routes.find(route => {
    return route.method === method && route.path === url;
  })

  if(route){
    return route.handler(req, res);
  }
  
  return res.writeHead(404).end('rota não encontrada');
})


server.listen(3333, () =>{
    console.log('Servidor rodando na porta 3333');
})
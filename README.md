# 🚀 Task Manager CRUD (Node.js Puro)

Um sistema de gestão de tarefas (To-Do List) desenvolvido inteiramente com **Node.js Nativo**, sem o uso de frameworks externos como Express ou Fastify. O objetivo principal deste projeto é aprofundar os conhecimentos nos fundamentos do Node.js, explorando conceitos de baixo nível que sustentam o ecossistema.

---

## Por que este projeto?

Ao construir um CRUD "do zero", somos forçados a lidar com desafios que frameworks modernos abstraem:
- **Streams & Buffers:** Como receber grandes volumes de dados de forma eficiente através das requisições.
- **HTTP Module:** Entendimento profundo do ciclo de Request/Response.
- **Persistence:** Manipulação de arquivos com o módulo `fs` para simular um banco de dados.
- **Roteamento:** Implementação manual de um sistema de rotas e middlewares.

---
## Tecnologias & Conceitos Utilizados

- **Node.js:** Versão 18+ (utilizando o modo `--watch`).
- **HTTP Module (`node:http`):** Para criação do servidor.
- **FileSystem (`node:fs`):** Persistência de dados em arquivos JSON.
- **Streams:** Processamento assíncrono de chunks de dados.
- **Buffers:** Manipulação e concatenação de dados binários.
- **Crypto:** Geração de IDs únicos (UUID).
- **ES Modules:** Organização de código moderna com `import/export`.

---

## Estrutura do Projeto

```text
.
├── src
│   ├── database.js          # Lógica de persistência (Banco de dados JSON)
│   ├── routes.js            # Definição das rotas da aplicação
│   ├── server.js            # Ponto de entrada e configuração do servidor
│   └── utils
│       └── middleware
│           └── json.js      # Interceptador de Streams para parsing de JSON
├── db.json                  # Arquivo onde as tarefas são armazenadas
└── package.json             # Configurações do projeto
```

---

## Como Executar

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/crud-nodejs.git
   ```

2. **Entre na pasta:**
   ```bash
   cd crud-nodejs
   ```

3. **Inicie o servidor:**
   ```bash
   npm run dev
   ```
   O servidor estará rodando em `http://localhost:3333`.

---

## API Endpoints

### Tarefas (Tasks)

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | `/tasks` | Lista todas as tarefas |
| `POST` | `/tasks` | Cria uma nova tarefa |
| `PUT` | `/tasks/:id` | Atualizar uma nova tarefa |
| `Delete` | `/tasks/:id` | Deletar uma nova tarefa |

#### Exemplo de Body (POST):
```json
{
  "title": "Estudar Node.js",
  "description": "Praticar conceitos de Streams e Buffers"
}
```

---

## Detalhes de Implementação

### Streams e Buffers
No Node.js, **Streams** são coleções de dados — assim como arrays ou strings — mas que não estão disponíveis todos de uma vez no tempo. Isso permite processar grandes volumes de dados de forma eficiente.

No arquivo `src/utils/middleware/json.js`, consumimos a stream da requisição (`req`):

```javascript
for await (const chunk of req) {
  buffers.push(chunk);
}
```

Os **Buffers** são utilizados pelo Node.js para representar dados binários. Como os dados chegam em pequenos pedaços (chunks), nós os armazenamos em um array de buffers e depois os concatenamos para formar o corpo completo da requisição:

```javascript
const body = JSON.parse(Buffer.concat(buffers).toString());
```

### Persistência de Dados
O projeto utiliza uma abordagem de banco de dados em arquivo (`db.json`). A classe `Database` no arquivo `src/database.js` encapsula a lógica de leitura e escrita assíncrona, garantindo que os dados persistam mesmo após o servidor ser reiniciado.



Desenvolvido por mim mesmopara fins de estudo.

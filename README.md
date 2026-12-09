# API de Tarefas

**Aluno(a):** Ana Laura Aparecida Miranda Cardoso

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
![Print do servidor rodando](docs/rundev.png)


5. Para conferir a API, em outro terminal: `npm run conferir`.
![Print do Servidor rodando](docs/rundevconferir.png)


## Endpoints

| Método | Rota | O que faz | Status de sucesso |
| :--- | :--- | :--- | :---: |
| GET | `/tarefas` | Lista todas as tarefas cadastradas | 200 |
| GET | `/tarefas/:id` | Busca uma tarefa específica pelo ID | 200 |
| POST | `/tarefas` | Cria uma nova tarefa | 201 |
| PUT | `/tarefas/:id` | Atualiza todos os dados de uma tarefa existente | 200 |
| PATCH | `/tarefas/:id` | Atualiza parcialmente os dados de uma tarefa existente | 200 |
| DELETE | `/tarefas/:id` | Remove uma tarefa pelo ID | 204 |
| GET | `/categorias` | Lista todas as categorias cadastradas | 200 |
| GET | `/categorias/:id` | Busca uma categoria específica pelo ID | 200 |
| POST | `/categorias` | Cria uma nova categoria | 201 |
| PUT | `/categorias/:id` | Atualiza os dados de uma categoria existente | 200 |
| PATCH | `/categorias/:id` | Atualiza parcialmente os dados de uma categoria existente | 200 |
| DELETE | `/categorias/:id` | Remove uma categoria pelo ID | 204 |


## Diagrama de classes

![Diagrama de classes](docs/diagrama-classes.png)

---

# Acompanhamento do projeto


## Sprint 1 — Tarefas e Construção da API

**Quadro no início:**

![Quadro no início do Sprint 1](docs/sprint1-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Bônus: 2 de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-final.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Sprint 2: 8 de 8 · Bônus: 5 de 5

## Reflexão final

- **O que aprendi:** Aprendi novos comandos no github e novas formas de tipos de erros, e de códigos.
- **O que foi mais difícil:** Adicionar os códigos sem conseguir conferir o que estava certo ou errado, e não conseguir fazer cada passo a passo com o github.
- **O que eu faria diferente:** nada.

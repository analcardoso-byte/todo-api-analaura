const { db } = require("../config/db");

function validarTarefa(dados, obrigatorio = true) {
  if (!dados) return "Os dados sao obrigatorios";

  if (obrigatorio) {
    if (!dados.titulo) return "O titulo e obrigatorio";
    if (!dados.prioridade) return "A prioridade e obrigatoria";
    if (!dados.status) return "O status e obrigatorio";
  }

  const prioridadesValidas = ["baixa", "media", "alta"];
  if (dados.prioridade !== undefined && !prioridadesValidas.includes(dados.prioridade)) {
    return "Prioridade invalida (use: baixa, media ou alta)";
  }

  const statusValidos = ["a_fazer", "fazendo", "feita"];
  if (dados.status !== undefined && !statusValidos.includes(dados.status)) {
    return "Status invalido (use: a_fazer, fazendo ou feita)";
  }

  return null;
}

async function listarTarefas(filtros = {}) {
  let sql =
    "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id";
  const condicoes = [];
  const valores = [];

  if (filtros.status) {
    condicoes.push("tarefas.status = ?");
    valores.push(filtros.status);
  }

  if (filtros.prioridade) {
    condicoes.push("tarefas.prioridade = ?");
    valores.push(filtros.prioridade);
  }

  if (condicoes.length > 0) {
    sql += " WHERE " + condicoes.join(" AND ");
  }

  const [linhas] = await db.query(sql, valores);
  return linhas;
}

async function buscarTarefaPorId(id) {
  const [linhas] = await db.query(
    "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id WHERE tarefas.id = ?",
    [id]
  );
  return linhas[0];
}

async function criarTarefa(dados) {
  const [resultado] = await db.query(
    "INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES (?, ?, ?, ?)",
    [dados.titulo, dados.prioridade, dados.status, dados.categoria_id || null]
  );
  return await buscarTarefaPorId(resultado.insertId);
}

async function atualizarTarefa(id, dados) {
  const [resultado] = await db.query(
    "UPDATE tarefas SET titulo = ?, prioridade = ?, status = ?, categoria_id = ? WHERE id = ?",
    [dados.titulo, dados.prioridade, dados.status, dados.categoria_id || null, id]
  );
  if (resultado.affectedRows === 0) return null;
  return await buscarTarefaPorId(id);
}

async function atualizarParcialTarefa(id, dados) {
  const tarefa = await buscarTarefaPorId(id);
  if (!tarefa) return null;

  if (dados.titulo !== undefined) tarefa.titulo = dados.titulo;
  if (dados.prioridade !== undefined) tarefa.prioridade = dados.prioridade;
  if (dados.status !== undefined) tarefa.status = dados.status;
  if (dados.categoria_id !== undefined) tarefa.categoria_id = dados.categoria_id;

  return await atualizarTarefa(id, tarefa);
}

async function deletarTarefa(id) {
  const [resultado] = await db.query("DELETE FROM tarefas WHERE id = ?", [id]);
  return resultado.affectedRows > 0;
}

module.exports = {
  validarTarefa,
  listarTarefas,
  buscarTarefaPorId,
  criarTarefa,
  atualizarTarefa,
  atualizarParcialTarefa,
  deletarTarefa,
};

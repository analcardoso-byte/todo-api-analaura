const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");

const router = express.Router();


router.use("/tarefas", tarefaRoutes);
router.use("/categorias", categoriaRoutes);


// Sprint 2: a rota de /categorias entra aqui.
const categoriaRoutes = require("./categoriaRoutes");
router.use("/categorias", categoriaRoutes)

module.exports = router;

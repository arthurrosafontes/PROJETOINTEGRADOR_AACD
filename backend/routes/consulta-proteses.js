const express = require('express');
const pool = require('../config/mysql');
<<<<<<< HEAD
const { exigirAutenticacao, exigirPerfil } = require('../middleware/autenticacao');

const router = express.Router();

router.get('/proteses', exigirAutenticacao, exigirPerfil('funcionario'), async (req, res) => {
=======
const { somenteFuncionario } = require('../middleware/autenticacao');

const router = express.Router();

router.get('/proteses', ...somenteFuncionario, async (req, res) => {
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
  try {
    const [linhas] = await pool.query(
      `SELECT id_protese, nome, codigo, tipo, regiao_corpo, material_recomendado,
              largura, profundidade, altura, altura_camada, infill, status
         FROM protese
        ORDER BY nome`
    );
    res.json(linhas);
  } catch (erro) {
    console.error('Erro ao listar próteses:', erro);
    res.status(500).json({ erro: 'Não foi possível listar as próteses.' });
  }
});

<<<<<<< HEAD
module.exports = router;
=======
module.exports = router;
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

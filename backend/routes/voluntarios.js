const express = require('express');
const router = express.Router();
const { cadastrarVoluntario, listarVoluntarios, aceitarVoluntario, removerVoluntario } = require('../controllers/voluntarioController');
<<<<<<< HEAD
const { exigirAutenticacao, exigirPerfil } = require('../middleware/autenticacao');

const somenteFuncionario = [exigirAutenticacao, exigirPerfil('funcionario')];
=======
const { somenteFuncionario } = require('../middleware/autenticacao');
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

router.post('/', cadastrarVoluntario);
router.get('/', ...somenteFuncionario, listarVoluntarios);
router.patch('/:id/aceitar', ...somenteFuncionario, aceitarVoluntario);
router.delete('/:id',...somenteFuncionario, removerVoluntario);

module.exports = router;

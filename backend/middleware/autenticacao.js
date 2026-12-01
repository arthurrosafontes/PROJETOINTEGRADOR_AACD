const jwt = require('jsonwebtoken');
const pool = require('../config/mysql');
<<<<<<< HEAD
const normalizar = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
=======
const { verificarAcesso } = require('../services/acesso-conta');
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

async function exigirAutenticacao(req, res, next) {
  const token = req.cookies?.aacd_sessao;
  if (!token || !process.env.JWT_SECRET) {
    return res.status(401).json({ erro: 'Faça login para continuar.' });
  }
  try {
    const dados = jwt.verify(token, process.env.JWT_SECRET, { issuer: 'aacd' });
    const [rows] = await pool.execute(
      `SELECT u.id_usuario, u.nome, u.email, u.tipo_usuario, u.status,
              v.id_voluntario, v.status_homologacao, f.id_funcionario
       FROM usuario u
       LEFT JOIN voluntario v ON v.id_usuario = u.id_usuario
       LEFT JOIN funcionario_aacd f ON f.id_usuario = u.id_usuario
       WHERE u.id_usuario = ? LIMIT 1`, [dados.sub]
    );
    const usuario = rows[0];
<<<<<<< HEAD
    const tipo = normalizar(usuario?.tipo_usuario);
    const perfilCorreto = dados.perfil === 'voluntario'
      ? tipo === 'voluntario' && usuario?.id_voluntario != null &&
        normalizar(usuario.status_homologacao) === 'aprovado' // ainda não aceito pelo funcionário = sem acesso
      :dados.perfil === 'funcionario' && tipo === 'funcionario aacd' && usuario?.id_funcionario != null;
    if (!usuario || normalizar(usuario.status) !== 'ativo' || !perfilCorreto) {
=======
    if (verificarAcesso(usuario, dados.perfil)) {
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
      return res.status(401).json({ erro: 'Sessão inválida.' });
    }
    req.usuario = { id_usuario: usuario.id_usuario, nome: usuario.nome, email: usuario.email,
      perfil: dados.perfil, id_voluntario: usuario.id_voluntario,
      id_funcionario: usuario.id_funcionario };
    next();
  } catch (erro) {
    if (erro.name === 'TokenExpiredError' || erro.name === 'JsonWebTokenError' || erro.name === 'NotBeforeError') {
      return res.status(401).json({ erro: 'Sessão inválida ou expirada.' });
    }
    console.error('Erro ao validar sessão:', erro);
    return res.status(500).json({ erro: 'Erro ao verificar sessão.' });
  }
}
function exigirPerfil(perfil) {
  return (req, res, next) => req.usuario?.perfil === perfil
    ? next() : res.status(403).json({ erro: 'Acesso não autorizado.' });
}
<<<<<<< HEAD
module.exports = { exigirAutenticacao, exigirPerfil };
=======
const somenteFuncionario = [exigirAutenticacao, exigirPerfil('funcionario')];
const somenteVoluntario = [exigirAutenticacao, exigirPerfil('voluntario')];

module.exports = { exigirAutenticacao, exigirPerfil, somenteFuncionario, somenteVoluntario };
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

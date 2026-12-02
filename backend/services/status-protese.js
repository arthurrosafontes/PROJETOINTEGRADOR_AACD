const TRANSICOES_PROTESE = {
  demanda: { de: 'Inativa', para: 'Revisão' },
  aceite: { de: 'Revisão', para: 'Ativa' }
};
async function mudarStatusProtese(conexao, idProtese, evento) {
  const { de, para } = TRANSICOES_PROTESE[evento];
  const [resultado] = await conexao.execute(
    'UPDATE protese SET status = ? WHERE id_protese = ? AND status = ?',
    [para, idProtese, de]
  );
  return resultado.affectedRows > 0;
}

module.exports = { mudarStatusProtese };

"use strict";

(() => {
  const { $, sessao } = AACD.util;

  function mostrarNome(nome) {
    $("hub-func-nome").textContent = nome ? `, ${nome}` : "";
    if (nome) $("usuario-nome").textContent = nome;
  }

  AACD.telas["tela-hub-funcionario"] = {
    async aoEntrar() {
      const guardado = sessao.obter();
      mostrarNome(guardado && guardado.perfil === "funcionario" ? guardado.nome : "");

      try {
        const usuario = await AACD.api.usuarioLogado();
        if (usuario.perfil !== "funcionario") return mostrarNome("");
        sessao.salvar({ ...guardado, ...usuario });
        mostrarNome(usuario.nome);
      } catch {
        if (!guardado) mostrarNome("");
      }
    }
  };
})();


(() => {
  const { $, sessao } = AACD.util;

  function mostrarNomev(nome) {
    $("hub-volu-nome").textContent = nome ? `, ${nome}` : "";
    if (nome) $("usuario-nome").textContent = nome;
  }

  AACD.telas["tela-hub-voluntario"] = {
    async aoEntrar() {
      const guardado = sessao.obter();
      mostrarNomev(guardado && guardado.perfil === "voluntario" ? guardado.nome : "");

      try {
        const usuario = await AACD.api.usuarioLogado();
        if (usuario.perfil !== "voluntario") return mostrarNomev("");
        sessao.salvar({ ...guardado, ...usuario });
        mostrarNomev(usuario.nome);
      } catch {
        if (!guardado) mostrarNomev("");
      }
    }
  };
})();


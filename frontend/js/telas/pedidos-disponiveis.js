/* =========================================================
   telas/pedidos-disponiveis.js — voluntário escolhe um pedido
   ========================================================= */
"use strict";

(() => {
  const { $, escapar, formatarData, mostrarToast, alternarDetalhes, listaDescricao } = AACD.util;
  const pesoPrioridade = { Urgente: 4, Alta: 3, Normal: 2, Baixa: 1 };
  let pedidos = [];
<<<<<<< HEAD
=======
  let estado = "carregando";
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

  const el = {};

  function filtrar() {
    const termo = el.busca.value.trim().toLowerCase();
    const prioridade = el.prioridade.value;

    const resultado = pedidos.filter(p => {
      const bateTexto = String(p.peca || "").toLowerCase().includes(termo) || String(p.id).includes(termo);
      const batePrioridade =
<<<<<<< HEAD
      prioridade === "todas" ||
      String(p.prioridade || "").trim().toLowerCase() ===
      prioridade.trim().toLowerCase();
=======
        prioridade === "todas" ||
        String(p.prioridade || "").trim().toLowerCase() === prioridade.toLowerCase();
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
      return bateTexto && batePrioridade;
    });

    const criado = (p) => String(p.criado || "");
    if (el.ordenar.value === "recentes") resultado.sort((a, b) => criado(b).localeCompare(criado(a)));
    if (el.ordenar.value === "antigos") resultado.sort((a, b) => criado(a).localeCompare(criado(b)));
    if (el.ordenar.value === "prioridade") resultado.sort((a, b) => (pesoPrioridade[b.prioridade] || 0) - (pesoPrioridade[a.prioridade] || 0));
    return resultado;
  }

  function renderizar() {
<<<<<<< HEAD
    const itens = filtrar();
    el.lista.innerHTML = itens.map(p => `
      <li class="cartao-item cartao-item--faixa" data-id="${escapar(p.id)}">
        <article aria-labelledby="pd-titulo-${escapar(p.id)}">
          <header class="cartao-item__titulo">
            <h2 id="pd-titulo-${escapar(p.id)}">${escapar(p.peca)}</h2>
            <span class="selo selo--${escapar(p.prioridade)}">Prioridade ${escapar(p.prioridade)}</span>
=======
    if (estado !== "pronto") return;
    const itens = filtrar();
    el.lista.innerHTML = itens.map(p => `
      <li class="card cartao-item cartao-item--faixa" data-id="${escapar(p.id)}">
        <article aria-labelledby="pd-titulo-${escapar(p.id)}">
          <header class="cartao-item__titulo">
            <h2 id="pd-titulo-${escapar(p.id)}">${escapar(p.peca)}</h2>
            <span class="badge rounded-pill selo selo--${escapar(p.prioridade)}">Prioridade ${escapar(p.prioridade)}</span>
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
            <span class="cartao-item__codigo">#${escapar(p.id)}</span>
          </header>
          <p class="cartao-item__detalhes">
            <span>Material: <strong>${escapar(p.material)}</strong></span>
            <span>Qtd: <strong>${escapar(p.quantidade)}</strong></span>
            <span>Tempo estimado: <strong>${escapar(p.tempo)}</strong></span>
            <span>Prazo: <strong><time datetime="${escapar(p.prazo)}">${formatarData(p.prazo)}</time></strong></span>
          </p>
        </article>
        <div class="cartao-item__acoes">
<<<<<<< HEAD
          <button type="button" class="botao botao--secundario" data-acao="detalhes"
                  aria-expanded="false" aria-controls="pd-extra-${escapar(p.id)}">Detalhes</button>
          <button type="button" class="botao botao--primario" data-acao="aceitar">Aceitar</button>
=======
          <button type="button" class="btn btn-outline-primary botao botao--secundario" data-acao="detalhes"
                  aria-expanded="false" aria-controls="pd-extra-${escapar(p.id)}">Detalhes</button>
          <button type="button" class="btn btn-primary botao botao--primario" data-acao="aceitar">Aceitar</button>
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
        </div>
        <div class="cartao-item__extra" id="pd-extra-${escapar(p.id)}" hidden>
          ${listaDescricao([
            ["Observações:", escapar(p.obs)],
            ["Criado em:", `<time datetime="${escapar(p.criado)}">${formatarData(p.criado)}</time>`]
          ])}
        </div>
      </li>`).join("");

    el.contador.textContent = `${itens.length} pedido(s) disponível(is)`;
<<<<<<< HEAD
    el.vazio.textContent = "Nenhum pedido encontrado.";
=======
    el.vazio.textContent = pedidos.length
      ? "Nenhum pedido corresponde à busca ou à prioridade selecionada. Ajuste os filtros para ver outros pedidos."
      : "Nenhum pedido disponível para suas impressoras no momento.";
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
    el.vazio.classList.remove("vazio--erro");
    el.vazio.hidden = itens.length > 0;
  }

  // Modal criado por JavaScript: não exige alterações no index.html.
<<<<<<< HEAD
function obterDialogo() {
=======
  function obterDialogo() {
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
    let dialogo = document.getElementById("pd-dialogo-impressora");
    if (dialogo) return dialogo;

    dialogo = document.createElement("dialog");
    dialogo.id = "pd-dialogo-impressora";
    dialogo.setAttribute("aria-labelledby", "pd-dialogo-titulo");

    dialogo.innerHTML = `
      <form method="dialog" id="pd-form-impressora">
        <h2 id="pd-dialogo-titulo">Escolher impressora</h2>
        <p id="pd-dialogo-resumo"></p>

        <label for="pd-dialogo-select">
          Impressora para produzir o pedido
        </label>

<<<<<<< HEAD
        <select id="pd-dialogo-select" required></select>
        <fieldset class="pd-dialogo-doacao">
  <legend>
    Deseja doar o material necessário para fabricar esta peça?
  </legend>

  <label>
    <input
      type="radio"
      name="doacao_material"
      value="sim"
      required
    >
    Sim, utilizarei meu próprio material.
  </label>

  <label>
    <input
      type="radio"
      name="doacao_material"
      value="nao"
      required
    >
    Não, precisarei que o material seja fornecido.
  </label>
</fieldset>

        <div class="pd-dialogo-acoes">
          <button type="button"
                  class="botao botao--secundario"
=======
        <select id="pd-dialogo-select" class="form-select" required></select>
        <fieldset class="pd-dialogo-doacao">
          <legend>Deseja doar o material necessário para fabricar esta peça?</legend>
          <label>
            <input type="radio" class="form-check-input" name="doacao_material" value="sim" required>
            Sim, utilizarei meu próprio material.
          </label>
          <label>
            <input type="radio" class="form-check-input" name="doacao_material" value="nao" required>
            Não, precisarei que o material seja fornecido.
          </label>
        </fieldset>

        <div class="pd-dialogo-acoes">
          <button type="button"
                  class="btn btn-outline-primary botao botao--secundario"
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
                  id="pd-dialogo-cancelar">
            Cancelar
          </button>

          <button type="submit"
<<<<<<< HEAD
                  class="botao botao--primario"
=======
                  class="btn btn-primary botao botao--primario"
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
                  id="pd-dialogo-confirmar">
            Confirmar aceite
          </button>
        </div>
      </form>`;

    document.body.appendChild(dialogo);
<<<<<<< HEAD
=======
    AACD.material.montarEscolha(dialogo.querySelector("form"));
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

    dialogo.querySelector("#pd-dialogo-cancelar")
      .addEventListener("click", () => dialogo.close());

    return dialogo;
<<<<<<< HEAD
}

  async function escolherImpressora(pedido) {
    const impressoras = await AACD.api.listarMinhasImpressoras();
    if (!Array.isArray(impressoras) || impressoras.length === 0) {
      mostrarToast("Você precisa cadastrar uma impressora antes de aceitar um pedido.", true);
=======
  }

  async function escolherImpressora(pedido) {
    const resultado = await AACD.api.consultarMatchmaking(pedido.id);
    const impressoras = resultado.candidatos.filter(i => i.compativel);
    if (impressoras.length === 0) {
      mostrarToast("Nenhuma impressora sua atende aos requisitos desta demanda. Confira material, dimensões, bico e disponibilidade.", true);
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
      return null;
    }

    const dialogo = obterDialogo();
    // Limpa a resposta anterior sempre que o formulário abrir
    dialogo.querySelector("#pd-form-impressora").reset();
<<<<<<< HEAD
    const seletor = dialogo.querySelector("#pd-dialogo-select");
    const resumo = dialogo.querySelector("#pd-dialogo-resumo");
    resumo.textContent = `Pedido #${pedido.id} — ${pedido.peca} (${pedido.material}; ${pedido.quantidade} unidade(s))`;
    seletor.replaceChildren(new Option("Selecione uma impressora", ""));

    impressoras.forEach(i => {
      const nome = i.nome_da_impressora || i.modelo_da_impressora || "Impressora";
      const modelo = i.modelo_da_impressora ? ` — ${i.modelo_da_impressora}` : "";
      seletor.add(new Option(`${nome}${modelo}`, String(i._id)));
    });
=======
    AACD.material.limparEscolha(dialogo.querySelector("form"));
    const seletor = dialogo.querySelector("#pd-dialogo-select");
    const resumo = dialogo.querySelector("#pd-dialogo-resumo");
    resumo.textContent = `Demanda #${pedido.id} — ${pedido.peca} (${pedido.material}; ${pedido.quantidade} unidade(s))`;
    seletor.replaceChildren(new Option("Selecione uma impressora", ""));

    impressoras.forEach(i => {
      const distancia = i.distanciaKm == null ? i.situacaoDistancia : i.distanciaKm.toLocaleString('pt-BR', {maximumFractionDigits:1}) + ' km por trajeto';
      seletor.add(new Option(i.nome + ' — ' + i.pontos + ' pontos — ' + distancia, i.id));
    });
    let informacao = dialogo.querySelector('[data-matchmaking-info]');
    if (!informacao) { informacao = document.createElement('p'); informacao.dataset.matchmakingInfo = ''; seletor.after(informacao); }
    informacao.className = 'small mt-2';
    informacao.textContent = (resultado.unidade ? 'Destino: ' + resultado.unidade.nome + '. ' : '') +
      (resultado.aviso || 'Impressoras ordenadas pela pontuação; em empate, pelo menor trajeto.') +
      ' Material, tamanho e bico são obrigatórios. Distância vale até 5 pontos. © openrouteservice.org · OpenStreetMap contributors.';

>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

    return new Promise(resolve => {
      const formulario = dialogo.querySelector("#pd-form-impressora");
      const confirmar = dialogo.querySelector("#pd-dialogo-confirmar");
      confirmar.disabled = false;
      const aoEnviar = e => {
        e.preventDefault();
<<<<<<< HEAD
if (!seletor.value) {
  seletor.reportValidity();
  return;
}

const resposta = formulario.querySelector(
  'input[name="doacao_material"]:checked'
);

if (!resposta) {
  mostrarToast("Informe se deseja doar o material.", true);
  return;
}

dialogo.close();

resolve({
  idImpressora: seletor.value,
  doacaoMaterial: resposta.value === "sim"
});
=======
        if (!formulario.reportValidity()) return;

        const doacaoMaterial = formulario.elements.doacao_material.value === "sim";
        const materialAacd = doacaoMaterial ? undefined : AACD.material.lerEscolha(formulario);
        dialogo.close();
        resolve({ idImpressora: seletor.value, doacaoMaterial, materialAacd });
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
      };
      const aoFechar = () => {
        formulario.removeEventListener("submit", aoEnviar);
        dialogo.removeEventListener("close", aoFechar);
        resolve(null);
      };
      formulario.addEventListener("submit", aoEnviar);
      dialogo.addEventListener("close", aoFechar);
      dialogo.showModal();
    });
  }

  async function aoClicarNaLista(e) {
    const botao = e.target.closest("button[data-acao]");
    if (!botao) return;
    const item = botao.closest(".cartao-item");
    const id = item.dataset.id;

    if (botao.dataset.acao === "detalhes") {
      alternarDetalhes(botao, "Detalhes");
      return;
    }

    if (botao.dataset.acao === "aceitar") {
      const pedido = pedidos.find(p => String(p.id) === id);
      if (!pedido) return;
      botao.disabled = true;
      botao.textContent = "Carregando impressoras...";
      try {
<<<<<<< HEAD
const escolha = await escolherImpressora(pedido);

if (!escolha) return;
        botao.textContent = "Aceitando...";
        // Passo seguinte: implementar essa rota no backend com transação MySQL.
        await AACD.api.aceitarDisponivel(
  id,
  escolha.idImpressora,
  escolha.doacaoMaterial
);
        item.classList.add("saindo");
        setTimeout(() => {
          pedidos = pedidos.filter(p => String(p.id) !== id);
          renderizar();
          mostrarToast(`Pedido #${id} aceito! Veja em "Pedidos aceitos".`);
=======
        const escolha = await escolherImpressora(pedido);
        if (!escolha) return;
        botao.textContent = "Aceitando...";
        const aceite = await AACD.api.aceitarDisponivel(
          id,
          escolha.idImpressora,
          escolha.doacaoMaterial,
          escolha.materialAacd
        );
        pedidos = pedidos.filter(p => String(p.id) !== id);
        item.classList.add("saindo");
        setTimeout(() => {
          renderizar();
          mostrarToast(`Demanda #${aceite.id_demanda} aceita. Pedido #${aceite.id_pedido} criado.`);
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
        }, 300);
      } catch (erro) {
        mostrarToast(erro.message, true);
      } finally {
<<<<<<< HEAD
        botao.disabled = false;
        botao.textContent = "Aceitar";
=======
        if (!item.classList.contains("saindo")) {
          botao.disabled = false;
          botao.textContent = "Aceitar";
        }
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
      }
    }
  }

  AACD.telas["tela-pedidos-disponiveis"] = {
    iniciar() {
      el.lista = $("pd-lista");
      el.busca = $("pd-busca");
      el.prioridade = $("pd-prioridade");
      el.ordenar = $("pd-ordenar");
      el.contador = $("pd-contador");
      el.vazio = $("pd-vazio");

      el.lista.addEventListener("click", aoClicarNaLista);
      el.busca.addEventListener("input", renderizar);
      el.prioridade.addEventListener("change", renderizar);
      el.ordenar.addEventListener("change", renderizar);
    },

    // Recarrega da API sempre que a tela é aberta
    async aoEntrar() {
<<<<<<< HEAD
      el.contador.textContent = "Carregando pedidos...";
      try {
        pedidos = await AACD.api.listarDisponiveis();
        renderizar();
      } catch (erro) {
=======
      estado = "carregando";
      el.lista.innerHTML = "";
      el.vazio.hidden = true;
      el.contador.textContent = "Carregando pedidos...";
      try {
        pedidos = await AACD.api.listarDisponiveis();
        estado = "pronto";
        renderizar();
      } catch (erro) {
        estado = "erro";
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
        pedidos = [];
        el.lista.innerHTML = "";
        el.contador.textContent = "";
        el.vazio.textContent = "Erro ao carregar os pedidos. Verifique se o backend está rodando.";
        el.vazio.classList.add("vazio--erro");
        el.vazio.hidden = false;
      }
    }
  };
})();

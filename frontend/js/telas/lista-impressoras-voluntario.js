/* =========================================================
   telas/lista-impressoras-voluntario.js — voluntário vê as
   impressoras cadastradas na rede e edita apenas as suas
   ========================================================= */
"use strict";

(() => {
  const { $, escapar, formatarData, mostrarToast, alternarDetalhes, listaDescricao, digitos, mascaras } = AACD.util;
  const camposEndereco = ["cep", "logradouro", "numero", "bairro", "complemento", "cidade", "estado"];

  let impressoras = [];
  let impressoraEmEdicao = null;
  let enderecoInicial = null;
  let consultaCep = 0;
  const el = {};

  // 220, 220, 250 -> "220 × 220 × 250 mm"
  function areaImpressao(i) {
    if (!i.largura || !i.profundidade || !i.altura) return "-";
    return `${escapar(i.largura)} × ${escapar(i.profundidade)} × ${escapar(i.altura)} mm`;
  }

  const local = (i) => [i.endereco.cidade, i.endereco.estado].filter(Boolean).join(" / ");

  function filtrar() {
    const termo = el.busca.value.trim().toLowerCase();
    const resultado = impressoras.filter(i =>
      `${i.nome} ${i.marca} ${i.modelo} ${i.endereco.cidade || ""}`.toLowerCase().includes(termo));

    const texto = (v) => String(v || "");
    if (el.ordenar.value === "recentes") resultado.sort((a, b) => texto(b.cadastro).localeCompare(texto(a.cadastro)));
    if (el.ordenar.value === "nome") resultado.sort((a, b) => texto(a.nome).localeCompare(texto(b.nome)));
    return resultado;
  }

  function renderizar(idDestaque = null) {
    const itens = filtrar();
    el.lista.innerHTML = itens.map(i => {
      const id = escapar(i.id);
      return `
      <li class="card cartao-item cartao-item--grande ${String(i.id) === String(idDestaque) ? "atualizado" : ""}" data-id="${id}">
        <article aria-labelledby="liv-titulo-${id}">
          <header class="cartao-item__titulo">
            <h2 id="liv-titulo-${id}">${escapar(i.nome || i.modelo)}</h2>
            <span class="badge rounded-pill selo selo--${escapar(i.tecnologia)}">${escapar(i.tecnologia)}</span>
          </header>
          <p class="cartao-item__detalhes">
            <span>Marca/Modelo: <strong>${escapar(i.marca)} ${escapar(i.modelo)}</strong></span>
            <span>Cidade: <strong>${escapar(local(i)) || "-"}</strong></span>
            <span>Materiais: <strong>${escapar(i.materiais) || "-"}</strong></span>
          </p>
        </article>
        <div class="cartao-item__acoes">
          <button type="button" class="btn btn-outline-primary botao botao--secundario" data-acao="detalhes"
                  aria-expanded="false" aria-controls="liv-extra-${id}">Detalhes</button>
          <button type="button" class="btn btn-primary botao botao--escuro" data-acao="editar">Editar</button>
        </div>
        <div class="cartao-item__extra" id="liv-extra-${id}" hidden>
          ${listaDescricao([
            ["Nome:", escapar(i.nome)],
            ["Marca:", escapar(i.marca)],
            ["Modelo:", escapar(i.modelo)],
            ["Tecnologia:", escapar(i.tecnologia)],
            ["Área de impressão:", areaImpressao(i)],
            ["Bico:", i.bico ? `${escapar(i.bico)} mm` : ""],
            ["Diâmetro do filamento:", i.diametroFilamento ? `${escapar(i.diametroFilamento)} mm` : ""],
            ["Temp. máx. do bico:", i.tempBico ? `${escapar(i.tempBico)} °C` : ""],
            ["Materiais:", escapar(i.materiais)],
            ["Status:", escapar(i.status)],
            ["Endereço:", escapar([i.endereco.logradouro, i.endereco.numero, i.endereco.complemento].filter(Boolean).join(", "))],
            ["Bairro:", escapar(i.endereco.bairro)],
            ["Cidade:", escapar(local(i))],
            ["CEP:", escapar(mascaras.cep(i.endereco.cep))],
            ["Cadastrada em:", `<time datetime="${escapar(i.cadastro)}">${formatarData(i.cadastro)}</time>`],
            ["Atualizada em:", i.atualizacao ? `<time datetime="${escapar(i.atualizacao)}">${formatarData(i.atualizacao)}</time>` : ""],
            ["Observações:", escapar(i.obs)]
          ])}
        </div>
      </li>`;
    }).join("");

    el.contador.textContent = `${itens.length} impressora(s) encontrada(s)`;
    el.vazio.classList.remove("vazio--erro");
    el.vazio.textContent = "Nenhuma impressora encontrada.";
    el.vazio.hidden = itens.length > 0;
  }

  // ===== Modal de edição =====
  // A lista só traz as impressoras do usuário; o servidor ainda recusa (403)
  // a edição de impressora de outro voluntário, e a mensagem aparece no modal.
  function abrirModal(impressora) {
    impressoraEmEdicao = impressora;
    consultaCep++;
    const f = el.form;
    f.nome.value = impressora.nome;
    f.marca.value = impressora.marca;
    f.modelo.value = impressora.modelo;
    f.bico.value = impressora.bico ?? "";
    f.diametro.value = impressora.diametroFilamento ?? "";
    f.largura.value = impressora.largura ?? "";
    f.profundidade.value = impressora.profundidade ?? "";
    f.altura.value = impressora.altura ?? "";
    f.tempBico.value = impressora.tempBico ?? "";
    f.materiais.value = impressora.materiais;
    f.obs.value = impressora.obs;
    for (const nome of camposEndereco) {
      f[nome].value = impressora.endereco[nome] ?? "";
    }
    f.cep.value = mascaras.cep(f.cep.value);
    enderecoInicial = lerEndereco();
    el.cepStatus.textContent = "";

    $("modal-minha-impressora-sub").textContent = `${impressora.marca} ${impressora.modelo}`.trim();
    el.erro.hidden = true;
    f.querySelectorAll("[aria-invalid]").forEach(c => c.removeAttribute("aria-invalid"));

    el.modal.showModal();
    f.nome.focus();
  }

  function fecharModal() {
    el.modal.close();
  }

  async function buscarCep() {
    const f = el.form;
    f.cep.value = mascaras.cep(f.cep.value);
    f.cep.removeAttribute("aria-invalid");
    const consulta = ++consultaCep;
    const cep = digitos(f.cep.value);
    el.cepStatus.textContent = "";
    if (cep.length !== 8) return;

    const campos = { logradouro: "rua", bairro: "bairro", cidade: "cidade", estado: "uf" };
    const antes = lerEndereco();
    el.cepStatus.textContent = "Buscando endereço…";
    const dados = await AACD.api.buscarCep(cep).catch(() => null);
    if (!el.modal.open || consulta !== consultaCep) return;
    if (!dados) {
      el.cepStatus.textContent = "Endereço indisponível pelo CEP. Preencha manualmente.";
      return;
    }

    const atual = lerEndereco();
    for (const [nome, chave] of Object.entries(campos)) {
      if (atual[nome] === antes[nome]) {
        f[nome].value = dados[chave];
        f[nome].removeAttribute("aria-invalid");
      }
    }
    el.cepStatus.textContent = dados.rua ? "Confira o endereço e o número." : "Complete o endereço manualmente.";
  }

  function mostrarErroModal(mensagem, entrada = null) {
    el.erro.textContent = mensagem;
    el.erro.hidden = false;
    if (entrada) {
      entrada.setAttribute("aria-invalid", "true");
      entrada.focus();
    }
  }

  function lerEndereco() {
    const endereco = Object.fromEntries(camposEndereco.map(nome => [nome, el.form[nome].value.trim()]));
    endereco.cep = digitos(endereco.cep);
    endereco.estado = endereco.estado.toUpperCase();
    return endereco;
  }

  // Lê e valida o formulário. Retorna os campos no formato do backend ou null.
  function lerFormulario() {
    const f = el.form;
    f.querySelectorAll("[aria-invalid]").forEach(c => c.removeAttribute("aria-invalid"));
    el.erro.hidden = true;

    for (const nome of ["nome", "marca", "modelo", "materiais"]) {
      if (!f[nome].value.trim()) {
        mostrarErroModal("Preencha todos os campos obrigatórios.", f[nome]);
        return null;
      }
    }
    const numeros = {};
    for (const nome of ["bico", "diametro", "largura", "profundidade", "altura"]) {
      const n = Number(f[nome].value);
      if (f[nome].value === "" || !Number.isFinite(n) || n <= 0) {
        mostrarErroModal("Os valores numéricos precisam ser maiores que zero.", f[nome]);
        return null;
      }
      numeros[nome] = n;
    }
    const tempBico = f.tempBico.value === "" ? null : Number(f.tempBico.value);
    if (tempBico !== null && (!Number.isFinite(tempBico) || tempBico <= 0)) {
      mostrarErroModal("A temperatura precisa ser um número maior que zero.", f.tempBico);
      return null;
    }

    const endereco = lerEndereco();
    const alterouEndereco = camposEndereco.some(nome => endereco[nome] !== enderecoInicial[nome]);
    if (alterouEndereco) {
      for (const [nome, valido, mensagem] of [
        ["cep", /^\d{8}$/.test(endereco.cep), "Informe um CEP com oito dígitos."],
        ["logradouro", endereco.logradouro, "Informe a rua ou avenida."],
        ["numero", endereco.numero, "Informe o número."],
        ["cidade", endereco.cidade, "Informe a cidade."],
        ["estado", /^[A-Z]{2}$/.test(endereco.estado), "Informe a UF com duas letras."]
      ]) {
        if (!valido) {
          mostrarErroModal(mensagem, f[nome]);
          return null;
        }
      }
    }
    const { bairroLegado } = impressoraEmEdicao;
    const observacoes = [!alterouEndereco && bairroLegado ? `Bairro: ${bairroLegado}` : "", f.obs.value.trim()]
      .filter(Boolean).join(" | ");

    return {
      nome_da_impressora: f.nome.value.trim(),
      marca_da_impressora: f.marca.value.trim(),
      modelo_da_impressora: f.modelo.value.trim(),
      diametro_bico_mm: numeros.bico,
      diametro_filamento_mm: numeros.diametro,
      volume_impressao: {
        largura_mm: numeros.largura,
        profundidade_mm: numeros.profundidade,
        altura_mm: numeros.altura
      },
      temperatura_maxima_bico: tempBico,
      filamentos_compativeis: f.materiais.value.split(",").map(m => m.trim()).filter(Boolean),
      observacoes,
      ...(alterouEndereco ? { localizacao: { endereco } } : {})
    };
  }

  async function salvar(e) {
    e.preventDefault();
    if (!impressoraEmEdicao || el.salvar.disabled) return;
    const dados = lerFormulario();
    if (!dados) return;

    const { id } = impressoraEmEdicao;
    el.salvar.disabled = true;
    el.salvar.textContent = "Salvando...";
    try {
      await AACD.api.editarMinhaImpressora(id, dados);
      fecharModal();
      await carregar(id);
      mostrarToast(`Impressora "${dados.nome_da_impressora}" atualizada.`);
    } catch (erro) {
      mostrarErroModal(erro.message);
    } finally {
      el.salvar.disabled = false;
      el.salvar.textContent = "Salvar alterações";
    }
  }

  async function carregar(idDestaque = null) {
    try {
      impressoras = await AACD.api.listarImpressorasVoluntario();
      renderizar(idDestaque);
    } catch {
      impressoras = [];
      el.lista.innerHTML = "";
      el.contador.textContent = "";
      el.vazio.textContent = "Erro ao carregar as impressoras. Verifique se o backend está rodando.";
      el.vazio.classList.add("vazio--erro");
      el.vazio.hidden = false;
    }
  }

  AACD.telas["tela-lista-impressoras-vol"] = {
    iniciar() {
      el.lista = $("liv-lista");
      el.busca = $("liv-busca");
      el.ordenar = $("liv-ordenar");
      el.contador = $("liv-contador");
      el.vazio = $("liv-vazio");
      el.modal = $("modal-minha-impressora");
      el.form = $("form-minha-impressora");
      el.erro = $("modal-minha-impressora-erro");
      el.salvar = $("modal-minha-impressora-salvar");
      el.cepStatus = $("mvi-cep-status");

      el.busca.addEventListener("input", () => renderizar());
      el.ordenar.addEventListener("change", () => renderizar());

      el.form.addEventListener("submit", salvar);
      el.form.cep.addEventListener("input", buscarCep);
      el.modal.querySelectorAll("[data-fechar]").forEach(b => b.addEventListener("click", fecharModal));
      el.modal.addEventListener("click", e => { if (e.target === el.modal) fecharModal(); }); // clique fora fecha
      el.modal.addEventListener("close", () => { impressoraEmEdicao = null; });

      el.lista.addEventListener("click", e => {
        const botao = e.target.closest("button[data-acao]");
        if (!botao) return;
        const item = botao.closest(".cartao-item");
        const impressora = impressoras.find(i => String(i.id) === item.dataset.id);
        if (!impressora) return;

        if (botao.dataset.acao === "detalhes") alternarDetalhes(botao, "Detalhes");
        if (botao.dataset.acao === "editar") abrirModal(impressora);
      });
    },

    aoEntrar() {
      el.contador.textContent = "Carregando impressoras...";
      return carregar();
    },

    // Ao sair da tela, o modal não pode ficar aberto
    aoSair() {
      if (el.modal && el.modal.open) fecharModal();
    }
  };
})();

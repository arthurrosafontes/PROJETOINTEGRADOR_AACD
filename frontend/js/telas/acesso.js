/* =========================================================
   telas/acesso.js — login (funcionário e voluntário),
   "esqueci a senha" e "mudança de senha"
   ========================================================= */
"use strict";

(() => {
  const { $, emailValido, mostrarToast, sessao } = AACD.util;

  // Marca/desmarca um campo como inválido e escreve a mensagem
  function erroCampo(campo, destino, texto) {
    campo.setAttribute("aria-invalid", texto ? "true" : "false");
    if (destino) destino.textContent = texto;
    return !texto;
  }

  // Login genérico usado pelas duas telas
  async function entrar({ form, email, senha, perfil, mensagem, destino }) {
    const botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    botao.textContent = "Entrando...";
    try {
      const resultado = await AACD.api.login(email, senha, perfil);
      // A verificação de permissões também acontece no servidor.
      const usuario = resultado.usuario;
      if (!usuario || usuario.perfil !== perfil) {
        mensagem.textContent = perfil === "funcionario"
          ? "Esta conta não possui acesso de funcionário AACD."
          : "Esta conta não possui acesso de voluntário.";
        return;
      }
      sessao.salvar(usuario);
      form.reset();
      location.hash = destino;
    } catch (erro) {
      mensagem.textContent = erro.message;
    } finally {
      botao.disabled = false;
      botao.textContent = "Entrar";
    }
  }

  // ===== LOGIN DO FUNCIONÁRIO =====
  AACD.telas["tela-login-funcionario"] = {
    iniciar() {
      const form = $("form-login-funcionario");
      const email = $("lf-email");
      const senha = $("lf-senha");
      const mensagem = $("lf-mensagem");

      [email, senha].forEach(campo => campo.addEventListener("input", () => {
        mensagem.textContent = "";
        campo.removeAttribute("aria-invalid");
      }));

      form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        mensagem.textContent = "";
        if (!emailValido(email.value)) {
          erroCampo(email, mensagem, "Informe um e-mail válido.");
          return email.focus();
        }
        if (!senha.value) {
          erroCampo(senha, mensagem, "Informe sua senha.");
          return senha.focus();
        }
        entrar({
          form, perfil: "funcionario", mensagem, destino: "#/funcionario",
          email: email.value.trim().toLowerCase(), senha: senha.value
        });
      });
    }
  };

  // ===== LOGIN DO VOLUNTÁRIO =====
  AACD.telas["tela-login-voluntario"] = {
    iniciar() {
      const form = $("form-login-voluntario");
      const email = $("lv-email");
      const senha = $("lv-senha");
      const erroEmail = $("lv-erro-email");
      const erroSenha = $("lv-erro-senha");
      const mensagem = $("lv-mensagem");

      email.addEventListener("input", () => { erroCampo(email, erroEmail, ""); mensagem.textContent = ""; });
      senha.addEventListener("input", () => { erroCampo(senha, erroSenha, ""); mensagem.textContent = ""; });

      form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        mensagem.textContent = "";
        const okEmail = erroCampo(email, erroEmail, emailValido(email.value) ? "" : "Informe um e-mail válido.");
        const okSenha = erroCampo(senha, erroSenha, senha.value ? "" : "Informe sua senha.");
        if (!okEmail) return email.focus();
        if (!okSenha) return senha.focus();
        entrar({
          form, perfil: "voluntario", mensagem, destino: "#/voluntario",
          email: email.value.trim().toLowerCase(), senha: senha.value
        });
      });
    }
  };

<<<<<<< HEAD
  // ===== ESQUECI A SENHA (serve para os dois perfis) =====
=======
  // A recuperação é mantida na memória durante as três telas, sem dados no endereço ou no navegador.
  let recuperacao;
  let visitaRecuperacao = 0;
  const areaDaRota = rota => rota.startsWith("/funcionario") ? "funcionario" : "voluntario";

  async function processar(form, texto, tarefa) {
    const botao = form.querySelector('button[type="submit"]');
    const rotulo = botao.textContent;
    botao.textContent = texto;
    for (const controle of form.querySelectorAll("button, input")) controle.disabled = true;
    try {
      await tarefa();
    } finally {
      for (const controle of form.querySelectorAll("button, input")) controle.disabled = false;
      botao.textContent = rotulo;
    }
  }

  // ===== SOLICITAÇÃO DO CÓDIGO =====
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
  AACD.telas["tela-esqueci-senha"] = {
    iniciar() {
      const form = $("form-esqueci-senha");
      const email = $("es-email");
      const erro = $("es-erro");
<<<<<<< HEAD

      email.addEventListener("input", () => erroCampo(email, erro, ""));

      // O servidor ainda não tem a rota de envio de código.
      $("es-reenviar").addEventListener("click", () => {
        if (!erroCampo(email, erro, emailValido(email.value) ? "" : "Informe um e-mail válido.")) return email.focus();
        mostrarToast("O envio de código ainda não está disponível no servidor.");
      });

      form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        if (!erroCampo(email, erro, emailValido(email.value) ? "" : "Informe um e-mail válido.")) return email.focus();
        form.reset();
        location.hash = "#/mudar-senha";
      });
    },
    // O link "voltar" leva ao login do perfil certo
    aoEntrar(_parametros, rota) {
      $("es-voltar").href = rota.startsWith("/funcionario") ? "#/funcionario/login" : "#/voluntario/login";
=======
      const mensagem = $("es-mensagem");

      email.addEventListener("input", () => {
        erroCampo(email, erro, "");
        mensagem.textContent = "";
      });

      form.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        if (!erroCampo(email, erro, emailValido(email.value) ? "" : "Informe um e-mail válido.")) return email.focus();
        const endereco = email.value.trim().toLowerCase();
        const area = $("es-voltar").getAttribute("href").split("/")[1];
        const visita = visitaRecuperacao;
        mensagem.textContent = "";
        await processar(form, "Enviando...", async () => {
          try {
            await AACD.api.solicitarCodigo(endereco);
            if (visita !== visitaRecuperacao) return;
            recuperacao = { email: endereco, area, reenviarApos: Date.now() + 60000 };
            form.reset();
            location.hash = `#/${area}/verificar-codigo`;
          } catch (falha) {
            if (visita === visitaRecuperacao) mensagem.textContent = falha.message;
          }
        });
      });
    },
    aoEntrar(_parametros, rota) {
      recuperacao = null;
      $("es-mensagem").textContent = "";
      $("es-voltar").href = `#/${areaDaRota(rota)}/login`;
    },
    aoSair() {
      visitaRecuperacao++;
    }
  };

  // ===== VERIFICAÇÃO DO CÓDIGO =====
  AACD.telas["tela-verificar-codigo"] = {
    iniciar() {
      const form = $("form-verificar-codigo");
      const codigo = $("vc-codigo");
      const erro = $("vc-erro");
      const mensagem = $("vc-mensagem");
      codigo.addEventListener("input", () => erroCampo(codigo, erro, ""));
      form.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        if (!recuperacao) return;
        const digitos = codigo.value.trim();
        if (!erroCampo(codigo, erro, /^\d{6}$/.test(digitos) ? "" : "Digite os 6 dígitos do código.")) {
          return codigo.focus();
        }
        const visita = visitaRecuperacao;
        mensagem.textContent = "";
        await processar(form, "Verificando...", async () => {
          try {
            const { autorizacao } = await AACD.api.validarCodigo(recuperacao.email, digitos);
            if (visita !== visitaRecuperacao) return;
            recuperacao.autorizacao = autorizacao;
            location.hash = `#/${recuperacao.area}/mudar-senha`;
          } catch (falha) {
            if (visita === visitaRecuperacao) erroCampo(codigo, erro, falha.message);
          }
        });
        if (visita === visitaRecuperacao && erro.textContent) codigo.focus();
      });

      $("vc-reenviar").addEventListener("click", async () => {
        if (!recuperacao) return;
        const segundos = Math.ceil((recuperacao.reenviarApos - Date.now()) / 1000);
        if (segundos > 0) {
          mensagem.textContent = `Aguarde ${segundos} s para reenviar o código.`;
          return;
        }
        const visita = visitaRecuperacao;
        mensagem.textContent = "Solicitando outro código...";
        await processar(form, "Verificar código", async () => {
          try {
            const resultado = await AACD.api.solicitarCodigo(recuperacao.email);
            if (visita !== visitaRecuperacao) return;
            recuperacao.reenviarApos = Date.now() + 60000;
            form.reset();
            erroCampo(codigo, erro, "");
            mensagem.textContent = resultado.mensagem;
          } catch (falha) {
            if (visita === visitaRecuperacao) mensagem.textContent = falha.message;
          }
        });
      });
    },
    aoEntrar(_parametros, rota) {
      const area = areaDaRota(rota);
      if (recuperacao?.area !== area || recuperacao.autorizacao) {
        location.hash = `#/${area}/esqueci-senha`;
        return;
      }
      $("vc-voltar").href = `#/${area}/esqueci-senha`;
      $("vc-mensagem").textContent = "";
    },
    aoSair() {
      visitaRecuperacao++;
      $("form-verificar-codigo").reset();
      erroCampo($("vc-codigo"), $("vc-erro"), "");
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
    }
  };

  // ===== MUDANÇA DE SENHA =====
  AACD.telas["tela-mudar-senha"] = {
    iniciar() {
      const form = $("form-mudar-senha");
      const senha = $("ms-senha");
      const confirmar = $("ms-confirmar");
      const erroSenha = $("ms-erro-senha");
      const erroConfirmar = $("ms-erro-confirmar");
<<<<<<< HEAD
=======
      const mensagem = $("ms-mensagem");
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17

      senha.addEventListener("input", () => erroCampo(senha, erroSenha, ""));
      confirmar.addEventListener("input", () => erroCampo(confirmar, erroConfirmar, ""));

<<<<<<< HEAD
      form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const okSenha = erroCampo(senha, erroSenha, senha.value.length >= 8 ? "" : "A senha precisa ter ao menos 8 caracteres.");
        const okConfirmar = erroCampo(confirmar, erroConfirmar, confirmar.value === senha.value ? "" : "As senhas não coincidem.");
        if (!okSenha) return senha.focus();
        if (!okConfirmar) return confirmar.focus();
        // O servidor ainda não tem a rota de troca de senha: por enquanto só volta ao início.
        form.reset();
        location.hash = "#/";
      });
=======
      form.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        if (!recuperacao?.autorizacao) return;
        const requisitos = senha.value.length >= 8 && new TextEncoder().encode(senha.value).length <= 72;
        const okSenha = erroCampo(senha, erroSenha, requisitos ? "" : "Use pelo menos 8 caracteres. O limite é de 72 bytes.");
        const okConfirmar = erroCampo(confirmar, erroConfirmar, confirmar.value === senha.value ? "" : "As senhas não coincidem.");
        if (!okSenha) return senha.focus();
        if (!okConfirmar) return confirmar.focus();
        const visita = visitaRecuperacao;
        mensagem.textContent = "";
        await processar(form, "Salvando...", async () => {
          try {
            const resultado = await AACD.api.redefinirSenha(recuperacao.email, recuperacao.autorizacao, senha.value);
            if (visita !== visitaRecuperacao) return;
            mostrarToast(resultado.mensagem);
            location.hash = `#/${recuperacao.area}/login`;
          } catch (falha) {
            if (visita === visitaRecuperacao) mensagem.textContent = falha.message;
          }
        });
      });
    },
    aoEntrar(_parametros, rota) {
      const area = areaDaRota(rota);
      if (!recuperacao?.autorizacao || recuperacao.area !== area) {
        location.hash = `#/${area}/esqueci-senha`;
        return;
      }
      $("ms-voltar").href = `#/${area}/esqueci-senha`;
      $("ms-mensagem").textContent = "";
    },
    aoSair() {
      visitaRecuperacao++;
      recuperacao = null;
      $("form-mudar-senha").reset();
      erroCampo($("ms-senha"), $("ms-erro-senha"), "");
      erroCampo($("ms-confirmar"), $("ms-erro-confirmar"), "");
>>>>>>> 2b2f6411c909eb566ff059b88a12112ff2dd9a17
    }
  };
})();

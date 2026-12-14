(function () {
  "use strict";
  try { if (window.top !== window.self) { window.top.location = window.self.location; } } catch (e) {}

  var C = {
    iandro: { nome: "Iandro Watchley Amos", tel: "258864446506" },
    lasley: { nome: "Lasley Antonio Langa", tel: "258845737397" }
  };
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Separadores do portfólio
  var tabs = $$('[role="tab"]'), views = $$('[role="tabpanel"]');
  function select(i) {
    tabs.forEach(function (t, j) {
      t.setAttribute("aria-selected", j === i ? "true" : "false");
      t.tabIndex = j === i ? 0 : -1;
      views[j].hidden = j !== i;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(i); });
    t.addEventListener("keydown", function (e) {
      var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (n === null) return;
      n = (n + tabs.length) % tabs.length;
      select(n); tabs[n].focus();
    });
  });

  // Formulário: prepara a mensagem e abre o WhatsApp (nada é guardado)
  var f = $("#form");
  if (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = f.elements.nome.value.trim().slice(0, 60);
      var com = f.elements.com.value;
      var serv = f.elements.servico.value.slice(0, 60);
      var msg = f.elements.msg.value.trim().slice(0, 500);
      if (!nome || !msg || !C[com]) { $("#aviso").textContent = "Preenche o teu nome e a mensagem."; return; }
      $("#aviso").textContent = "";
      var texto = "Olá " + C[com].nome.split(" ")[0] + ", sou " + nome + ". Serviço: " + serv + ".\n" + msg;
      window.open("https://wa.me/" + C[com].tel + "?text=" + encodeURIComponent(texto), "_blank", "noopener,noreferrer");
    });
  }

  var ano = $("#ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();

(function () {
  var S = window.SITE;
  var apps = {};
  S.apps.forEach(function (a) { apps[a.id] = a; });

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // [texto](id-do-app) ou [texto](https://...)
  function linkify(text) {
    return esc(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, label, target) {
      var url = apps[target] ? apps[target].link : target;
      if (!/^https?:\/\//.test(url)) return label;
      return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + "</a>";
    });
  }

  function el(id, html) { document.getElementById(id).innerHTML = html; }

  el("boas-vindas", esc(S.boasVindas));

  el("lista-otimizacao", S.otimizacao.map(function (i) {
    return '<article class="card"><h3>' + esc(i.titulo) + "</h3><p>" + linkify(i.texto) + "</p></article>";
  }).join(""));

  el("lista-apps", S.apps.map(function (a) {
    return '<article class="card"><h3>' + esc(a.nome) + '</h3><p class="func">' + esc(a.funcao) +
      "</p><p>" + esc(a.descricao) + '</p><a class="btn" href="' + esc(a.link) +
      '" target="_blank" rel="noopener noreferrer">' + esc(a.rotulo || "Baixar " + a.nome) + "</a></article>";
  }).join(""));

  el("lista-codigos", S.codigos.map(function (c, i) {
    return '<article class="card"><h3>' + esc(c.nome) + "</h3><p>" + esc(c.descricao) +
      '</p><code class="code" id="cmd-' + i + '" tabindex="0">' + esc(c.comando) +
      '</code><button class="btn" type="button" data-copy="' + i + '">Copiar comando</button></article>';
  }).join(""));

  function copiar(texto) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto);
    return new Promise(function (ok, fail) {
      var t = document.createElement("textarea");
      t.value = texto; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy") ? ok() : fail(); } catch (e) { fail(e); }
      document.body.removeChild(t);
    });
  }

  document.getElementById("lista-codigos").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-copy]");
    if (!b) return;
    var texto = S.codigos[Number(b.dataset.copy)].comando;
    copiar(texto).then(function () {
      b.textContent = "Copiado"; b.dataset.ok = "true";
    }, function () {
      b.textContent = "Selecione e copie";
    }).then(function () {
      setTimeout(function () { b.textContent = "Copiar comando"; delete b.dataset.ok; }, 2000);
    });
  });

  // Destaca a seção atual na navegação
  var links = document.querySelectorAll(".nav a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) {
            l.toggleAttribute("aria-current", l.getAttribute("href") === "#" + en.target.id);
            if (l.hasAttribute("aria-current")) l.setAttribute("aria-current", "true");
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section").forEach(function (s) { io.observe(s); });
  }
})();

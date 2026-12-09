/* LuBella Ateliê — lógica do site. Não precisa editar este arquivo:
   preços, produtos, ocasiões e perguntas ficam em js/config.js. */
(function () {
  "use strict";
  var C = window.LUBELLA;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var brl = function (v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  /* api.whatsapp.com (e não wa.me): o redirecionamento do wa.me estraga emojis na mensagem. */
  var waLink = function (texto) {
    return "https://api.whatsapp.com/send?phone=" + C.whatsapp + (texto ? "&text=" + encodeURIComponent(texto) : "");
  };
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var toque = window.matchMedia && window.matchMedia("(hover: none)").matches;

  var produtos = C.produtos.filter(function (p) { return p.ativo !== false; });
  var porId = {}; produtos.forEach(function (p) { porId[p.id] = p; });

  /* ---------- Pedido (fica salvo no navegador da cliente) ---------- */
  var CHAVE = "lubella-pedido-v1";
  var pedido = [];
  try { pedido = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { pedido = []; }
  if (!Array.isArray(pedido)) pedido = [];
  pedido = pedido.filter(function (i) {
    return i && porId[i.id] && porId[i.id].opcoes[i.op] && i.qtd > 0 && i.qtd <= 99;
  });
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(pedido)); } catch (e) { /* sem armazenamento: segue em memória */ } }

  /* ---------- Links fixos ---------- */
  $$("[data-whats]").forEach(function (a) {
    a.href = waLink("Olá, LuBella! Vim pelo site e queria tirar uma dúvida.");
    a.target = "_blank"; a.rel = "noopener";
  });
  var insta = "https://instagram.com/" + encodeURIComponent(C.instagram);
  $("#link-insta").href = insta;
  $("#link-insta-cta").href = insta;
  $("#slogan").textContent = C.slogan;
  $("#cidade").textContent = C.cidade;
  if (C.aviso) { var av = $("#aviso-topo"); av.textContent = C.aviso; av.hidden = false; }

  /* ---------- Aviso rápido (toast) ---------- */
  var toastEl = $("#toast"), toastTimer;
  function toast(html) {
    toastEl.innerHTML = html; toastEl.hidden = false;
    toastEl.classList.remove("toast--on"); void toastEl.offsetWidth; toastEl.classList.add("toast--on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("toast--on"); setTimeout(function () { toastEl.hidden = true; }, 300); }, 3200);
    var b = $("button", toastEl); if (b) b.addEventListener("click", abrirPainel);
  }

  /* ---------- Filtros ---------- */
  var filtroAtual = "todos";
  var cats = [{ id: "todos", nome: "Todos" }].concat(C.categorias.filter(function (c) {
    return produtos.some(function (p) { return p.categoria === c.id; });
  }));
  var boxFiltros = $("#filtros");
  cats.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "filtro"; b.textContent = c.nome; b.dataset.cat = c.id;
    b.setAttribute("aria-pressed", c.id === filtroAtual ? "true" : "false");
    b.addEventListener("click", function () { filtrar(c.id); });
    boxFiltros.appendChild(b);
  });
  function filtrar(id) {
    filtroAtual = id;
    $$(".filtro", boxFiltros).forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.cat === id ? "true" : "false"); });
    renderGrade();
  }

  /* ---------- Ocasiões ("Para que é o seu pedido?") ---------- */
  var boxOc = $("#lista-ocasioes");
  (C.ocasioes || []).forEach(function (o, i) {
    if (!cats.some(function (c) { return c.id === o.categoria; })) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "ocasiao"; b.setAttribute("data-reveal", "");
    b.style.setProperty("--atraso", (i * 70) + "ms");
    b.innerHTML = '<span class="ocasiao__emoji" aria-hidden="true">' + esc(o.emoji) + "</span>" +
      '<span class="ocasiao__titulo">' + esc(o.titulo) + "</span>" +
      '<span class="ocasiao__texto">' + esc(o.texto) + "</span>" +
      '<span class="ocasiao__ir" aria-hidden="true">Ver opções →</span>';
    b.addEventListener("click", function () {
      filtrar(o.categoria);
      $("#catalogo").scrollIntoView({ behavior: calmo ? "auto" : "smooth" });
    });
    boxOc.appendChild(b);
  });

  /* ---------- Catálogo ---------- */
  function infoPreco(p, op) {
    var o = p.opcoes[op];
    var extra = "";
    if (o.unidades && o.unidades > 1 && p.unidadeNome) {
      extra = "<span>" + brl(o.preco / o.unidades) + " por " + esc(p.unidadeNome) + "</span>";
      var base = p.opcoes[0];
      if (base.unidades === 1) {
        var econ = base.preco * o.unidades - o.preco;
        if (econ > 0.5) extra += '<span class="economia">economia de ' + brl(econ) + "</span>";
      }
    }
    return "<strong>" + brl(o.preco) + "</strong>" + extra;
  }

  function renderGrade() {
    var grade = $("#grade");
    var lista = produtos.filter(function (p) { return filtroAtual === "todos" || p.categoria === filtroAtual; });
    grade.innerHTML = "";
    if (!lista.length) { grade.innerHTML = '<p class="grade__vazio">Nenhum produto nesta categoria por enquanto.</p>'; return; }
    lista.forEach(function (p, n) {
      var op = Math.min(p.padrao || 0, p.opcoes.length - 1);
      var card = document.createElement("article");
      var papel = p.categoria === "papelaria" || p.categoria === "cartoes";
      card.className = "produto produto--entra" + (papel ? " produto--papelaria" : "");
      card.style.setProperty("--atraso", Math.min(n, 5) * 60 + "ms");
      var idSel = "op-" + p.id;
      card.innerHTML =
        '<div class="produto__foto">' +
          '<img src="' + esc(p.imagem) + '" alt="' + esc(p.alt || p.nome) + '" loading="lazy" width="800" height="800">' +
          (p.selo ? '<span class="selo">' + esc(p.selo) + "</span>" : "") +
        "</div>" +
        '<div class="produto__corpo">' +
          "<h3>" + esc(p.nome) + "</h3>" +
          '<p class="produto__desc">' + esc(p.descricao) + "</p>" +
          (p.observacao ? '<p class="produto__obs">' + esc(p.observacao) + "</p>" : "") +
          '<div class="escolha">' +
            '<label for="' + idSel + '">Escolha o kit</label>' +
            '<select id="' + idSel + '">' +
              p.opcoes.map(function (o, i) {
                return '<option value="' + i + '"' + (i === op ? " selected" : "") + ">" + esc(o.nome) + " · " + brl(o.preco) + "</option>";
              }).join("") +
            "</select>" +
            '<p class="preco" aria-live="polite">' + infoPreco(p, op) + "</p>" +
            '<div class="linha-add">' +
              '<div class="qtd" role="group" aria-label="Quantidade">' +
                '<button type="button" data-q="-1" aria-label="Diminuir quantidade">−</button>' +
                "<output>1</output>" +
                '<button type="button" data-q="1" aria-label="Aumentar quantidade">+</button>' +
              "</div>" +
              '<button type="button" class="btn btn--vinho add">Adicionar ao pedido</button>' +
            "</div>" +
          "</div>" +
        "</div>";

      var sel = $("select", card), precoEl = $(".preco", card), out = $("output", card), add = $(".add", card);
      var qtd = 1;
      sel.addEventListener("change", function () {
        op = +sel.value; precoEl.innerHTML = infoPreco(p, op);
        precoEl.classList.remove("preco--pulsa"); void precoEl.offsetWidth; precoEl.classList.add("preco--pulsa");
      });
      $$("[data-q]", card).forEach(function (b) {
        b.addEventListener("click", function () { qtd = Math.max(1, Math.min(20, qtd + +b.dataset.q)); out.textContent = qtd; });
      });
      add.addEventListener("click", function () {
        adicionar(p.id, op, qtd);
        add.textContent = "Adicionado ✓"; add.classList.add("btn--ok");
        setTimeout(function () { add.textContent = "Adicionar ao pedido"; add.classList.remove("btn--ok"); }, 1600);
        voar($("img", card));
        toast("<span><strong>" + esc(p.opcoes[op].nome) + "</strong> no pedido</span>" +
          '<button type="button" class="toast__btn">Ver pedido</button>');
        qtd = 1; out.textContent = 1;
      });
      grade.appendChild(card);
    });
  }

  /* Miniatura que "voa" até a barra do pedido */
  function voar(img) {
    if (calmo || !img) return;
    var destino = $("#barra");
    var r = img.getBoundingClientRect();
    var clone = img.cloneNode(); clone.className = "voando"; clone.alt = "";
    clone.style.setProperty("left", r.left + "px"); clone.style.setProperty("top", r.top + "px");
    clone.style.setProperty("width", r.width + "px"); clone.style.setProperty("height", r.height + "px");
    document.body.appendChild(clone);
    requestAnimationFrame(function () {
      var d = destino.getBoundingClientRect();
      var alvoX = (d.width ? d.left + 30 : innerWidth / 2) - r.left - r.width / 2;
      var alvoY = (d.height ? d.top + d.height / 2 : innerHeight - 40) - r.top - r.height / 2;
      clone.style.setProperty("transform", "translate(" + alvoX + "px," + alvoY + "px) scale(.12) rotate(-12deg)");
      clone.style.setProperty("opacity", ".4");
    });
    setTimeout(function () { clone.remove(); destino.classList.remove("barra--pula"); void destino.offsetWidth; destino.classList.add("barra--pula"); }, 650);
  }

  /* ---------- Pedido ---------- */
  function adicionar(id, op, qtd) {
    var ex = pedido.find(function (i) { return i.id === id && i.op === op; });
    if (ex) ex.qtd = Math.min(99, ex.qtd + qtd); else pedido.push({ id: id, op: op, qtd: qtd });
    salvar(); renderPedido();
  }
  function remover(idx) { pedido.splice(idx, 1); salvar(); renderPedido(); }
  function mudarQtd(idx, d) {
    var i = pedido[idx]; if (!i) return;
    i.qtd += d;
    if (i.qtd < 1) { remover(idx); return; }
    i.qtd = Math.min(99, i.qtd);
    salvar(); renderPedido();
  }

  function subtotal() {
    return pedido.reduce(function (s, i) { return s + porId[i.id].opcoes[i.op].preco * i.qtd; }, 0);
  }
  function pagamento() { var r = $('input[name="pagamento"]:checked'); return r ? r.value : "pix"; }
  function total() { var t = subtotal(); return pagamento() === "cartao" ? t * (1 + C.acrescimoCartao) : t; }

  function renderPedido() {
    var n = pedido.reduce(function (s, i) { return s + i.qtd; }, 0);
    var barra = $("#barra");
    barra.hidden = n === 0;
    document.body.classList.toggle("tem-pedido", n > 0);
    $("#barra-qtd").textContent = n + (n === 1 ? " item no pedido" : " itens no pedido");
    $("#barra-total").textContent = brl(total());

    var ul = $("#itens"); ul.innerHTML = "";
    $("#vazio").hidden = n > 0;
    pedido.forEach(function (i, idx) {
      var p = porId[i.id], o = p.opcoes[i.op];
      var li = document.createElement("li"); li.className = "item";
      li.innerHTML =
        '<img src="' + esc(p.imagem) + '" alt="">' +
        '<div><p class="item__nome">' + esc(p.nome) + '</p><p class="item__det">' + esc(o.nome) + "</p>" +
          '<div class="qtd qtd--mini" role="group" aria-label="Quantidade de ' + esc(p.nome) + '">' +
            '<button type="button" data-d="-1" aria-label="Diminuir">−</button><output>' + i.qtd + '</output><button type="button" data-d="1" aria-label="Aumentar">+</button>' +
          "</div></div>" +
        '<div class="item__acoes"><span class="item__preco">' + brl(o.preco * i.qtd) + '</span><button type="button" class="item__rem">Remover</button></div>';
      $(".item__rem", li).addEventListener("click", function () { remover(idx); });
      $$("[data-d]", li).forEach(function (b) { b.addEventListener("click", function () { mudarQtd(idx, +b.dataset.d); }); });
      ul.appendChild(li);
    });

    /* Pedido mínimo com barra de progresso */
    var sub = subtotal(), min = $("#minimo");
    min.hidden = !(n > 0 && sub < C.pedidoMinimo);
    if (!min.hidden) {
      $("#minimo-txt").textContent = "Faltam " + brl(C.pedidoMinimo - sub) + " para o pedido mínimo de " + brl(C.pedidoMinimo) + ".";
      $("#minimo-progresso").style.setProperty("width", Math.round(sub / C.pedidoMinimo * 100) + "%");
    }

    /* Sugestão "combina com" */
    var box = $("#sugestao"), sug = null;
    var noPedido = {}; pedido.forEach(function (i) { noPedido[i.id] = true; });
    pedido.some(function (i) {
      var s = C.sugestoes && C.sugestoes[i.id];
      if (s && porId[s] && !noPedido[s]) { sug = porId[s]; return true; }
      return false;
    });
    box.hidden = !sug; box.innerHTML = "";
    if (sug) {
      var opS = Math.min(sug.padrao || 0, sug.opcoes.length - 1);
      box.innerHTML = '<img src="' + esc(sug.imagem) + '" alt="">' +
        '<div><p class="sugestao__rot">Combina com o seu pedido</p><p class="sugestao__nome">' + esc(sug.nome) + " · " + esc(sug.opcoes[opS].nome) + "</p>" +
        '<p class="sugestao__preco">' + brl(sug.opcoes[opS].preco) + "</p></div>" +
        '<button type="button" class="btn btn--linha btn--peq">+ Adicionar</button>';
      $("button", box).addEventListener("click", function () { adicionar(sug.id, opS, 1); });
    }

    $("#total").textContent = brl(total());
    $("#resumo-obs").textContent = pagamento() === "cartao"
      ? "Inclui 5% do cartão no crédito à vista. Parcelado tem o juro da maquininha. Valor final confirmado no WhatsApp."
      : "Sinal de 50% no Pix para começar. Valor final confirmado no WhatsApp.";
  }

  $$('input[name="pagamento"]').forEach(function (r) { r.addEventListener("change", renderPedido); });

  var painel = $("#painel");
  function abrirPainel() {
    if (painel.open) return;
    if (painel.showModal) painel.showModal(); else painel.setAttribute("open", "");
  }
  $("#abrir-pedido").addEventListener("click", abrirPainel);
  painel.addEventListener("click", function (e) { if (e.target === painel) painel.close(); });

  /* Data mínima = hoje */
  (function () {
    var d = new Date(), z = function (x) { return (x < 10 ? "0" : "") + x; };
    $('input[name="data"]').min = d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  })();

  /* ---------- Mensagem para o WhatsApp ---------- */
  function dataBR(v) { if (!v) return ""; var d = v.split("-"); return d[2] + "/" + d[1] + "/" + d[0]; }

  $("#dados").addEventListener("submit", function (e) {
    e.preventDefault();
    var aviso = $("#aviso"); aviso.hidden = true;
    var f = e.target;
    if (!pedido.length) { aviso.textContent = "Adicione pelo menos um item do catálogo."; aviso.hidden = false; return; }
    if (!f.nome.value.trim()) { aviso.textContent = "Escreva seu nome para a gente saber quem é."; aviso.hidden = false; f.nome.focus(); return; }
    if (subtotal() < C.pedidoMinimo) { aviso.textContent = "O pedido mínimo é " + brl(C.pedidoMinimo) + ". Que tal um kit maior?"; aviso.hidden = false; return; }

    var linhas = ["Olá, LuBella! 💗 Quero fazer este pedido:", ""];
    pedido.forEach(function (i) {
      var p = porId[i.id], o = p.opcoes[i.op];
      linhas.push("• " + i.qtd + "× " + p.nome + " — " + o.nome + " (" + brl(o.preco * i.qtd) + ")");
    });
    linhas.push("");
    var pag = pagamento() === "cartao" ? "Cartão (+5%)" : "Pix";
    linhas.push("Total estimado: " + brl(total()) + " · " + pag);
    linhas.push("Nome: " + f.nome.value.trim());
    if (f.data.value) linhas.push("Preciso até: " + dataBR(f.data.value));
    if (f.obs.value.trim()) linhas.push("Tema/observações: " + f.obs.value.trim());
    linhas.push("Entrega: " + f.entrega.value);
    linhas.push("");
    linhas.push("Já vou separar as fotos para enviar 📸");

    var url = waLink(linhas.join("\n"));
    var reserva = $("#link-envio");
    reserva.href = url; reserva.hidden = false;
    var w = null;
    try { w = window.open(url, "_blank"); } catch (err) { w = null; }
    if (w) { try { w.opener = null; } catch (err) { /* ok */ } }
    else { reserva.focus(); /* bloqueador de pop-up: o link de reserva fica em destaque */ }
  });

  /* ---------- FAQ ---------- */
  var faq = $("#faq");
  C.faq.forEach(function (q) {
    var d = document.createElement("details");
    d.setAttribute("data-reveal", "");
    d.innerHTML = "<summary>" + esc(q.p) + "</summary><p>" + esc(q.r) + "</p>";
    faq.appendChild(d);
  });

  /* ---------- Geladeira: ímãs arrastáveis + leve inclinação 3D ---------- */
  (function () {
    var gel = $("#geladeira"), cena = $("#cena");
    if (!gel) return;
    var topo = 3;
    $$("[data-ima]", gel).forEach(function (ima) {
      var x = 0, y = 0, ini = null;
      ima.addEventListener("pointerdown", function (e) {
        ini = { px: e.clientX, py: e.clientY, x: x, y: y };
        ima.setPointerCapture(e.pointerId);
        ima.classList.add("ima--pega"); ima.style.setProperty("z-index", ++topo);
        cena.classList.add("cena--usada");
      });
      ima.addEventListener("pointermove", function (e) {
        if (!ini) return;
        var g = gel.getBoundingClientRect(), r = ima.getBoundingClientRect();
        var lim = { x: g.width / 2 - r.width / 3, y: g.height / 2 - r.height / 3 };
        x = Math.max(-lim.x, Math.min(lim.x, ini.x + e.clientX - ini.px));
        y = Math.max(-lim.y, Math.min(lim.y, ini.y + e.clientY - ini.py));
        ima.style.setProperty("--dx", x + "px"); ima.style.setProperty("--dy", y + "px");
      });
      var soltar = function () { if (!ini) return; ini = null; ima.classList.remove("ima--pega"); };
      ima.addEventListener("pointerup", soltar);
      ima.addEventListener("pointercancel", soltar);
    });
    if (calmo || toque) return;
    cena.addEventListener("pointermove", function (e) {
      var r = cena.getBoundingClientRect();
      var rx = ((e.clientY - r.top) / r.height - .5) * -6, ry = ((e.clientX - r.left) / r.width - .5) * 8;
      gel.style.setProperty("--rx", rx.toFixed(2) + "deg"); gel.style.setProperty("--ry", ry.toFixed(2) + "deg");
    });
    cena.addEventListener("pointerleave", function () { gel.style.setProperty("--rx", "0deg"); gel.style.setProperty("--ry", "0deg"); });
  })();

  /* ---------- Simulador "Veja sua foto virar ímã" ---------- */
  (function () {
    var arq = $("#sim-arquivo"), foto = $("#sim-foto"), moldura = $("#sim-ima"), zoom = $("#sim-zoom");
    var z = 1, x = 0, y = 0, url = null, ini = null;
    function aplicar() {
      var m = moldura.getBoundingClientRect().width;
      var folga = (m * z - m) / 2;
      x = Math.max(-folga, Math.min(folga, x)); y = Math.max(-folga, Math.min(folga, y));
      foto.style.setProperty("transform", "translate(" + x + "px," + y + "px) scale(" + z + ")");
    }
    arq.addEventListener("change", function () {
      var f = arq.files && arq.files[0];
      if (!f || !/^image\//.test(f.type)) return;
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(f);
      foto.src = url; foto.alt = "Prévia da sua foto em ímã";
      z = 1; x = 0; y = 0; zoom.value = 1; aplicar();
      $("#sim-controles").hidden = false;
      moldura.classList.add("sim__ima--nova");
      $(".sim__escolher").textContent = "Trocar foto";
      if (innerWidth < 900) moldura.scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "center" });
    });
    zoom.addEventListener("input", function () { z = +zoom.value; aplicar(); });
    moldura.addEventListener("pointerdown", function (e) {
      if (!url) return;
      ini = { px: e.clientX, py: e.clientY, x: x, y: y }; moldura.setPointerCapture(e.pointerId);
    });
    moldura.addEventListener("pointermove", function (e) {
      if (!ini) return; x = ini.x + e.clientX - ini.px; y = ini.y + e.clientY - ini.py; aplicar();
    });
    moldura.addEventListener("pointerup", function () { ini = null; });
    moldura.addEventListener("pointercancel", function () { ini = null; });
    $("#sim-quero").addEventListener("click", function () {
      filtrar("imas");
      $("#catalogo").scrollIntoView({ behavior: calmo ? "auto" : "smooth" });
      toast("<span>Agora escolha quantos ímãs quer no kit 👇</span>");
    });
  })();

  /* ---------- Revelação ao rolar + parallax suave ---------- */
  (function () {
    var els = $$("[data-reveal]");
    if (calmo || !("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("visivel"); }); return; }
    document.documentElement.classList.add("anima");
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visivel"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });

    var par = $$("[data-parallax]"), pendente = false;
    if (!par.length) return;
    function mover() {
      pendente = false;
      par.forEach(function (img) {
        var r = img.parentNode.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.setProperty("transform", "translateY(" + (p * -28).toFixed(1) + "px) scale(1.12)");
      });
    }
    addEventListener("scroll", function () { if (!pendente) { pendente = true; requestAnimationFrame(mover); } }, { passive: true });
    mover();
  })();

  renderGrade();
  renderPedido();
})();

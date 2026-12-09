/* LuBella Ateliê — lógica do site. Não precisa editar este arquivo:
   preços, produtos e perguntas ficam em js/config.js. */
(function () {
  "use strict";
  var C = window.LUBELLA;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var brl = function (v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var waLink = function (texto) { return "https://wa.me/" + C.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : ""); };

  var produtos = C.produtos.filter(function (p) { return p.ativo !== false; });
  var porId = {}; produtos.forEach(function (p) { porId[p.id] = p; });

  /* ---------- Pedido (fica salvo no navegador da cliente) ---------- */
  var CHAVE = "lubella-pedido-v1";
  var pedido = [];
  try { pedido = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { pedido = []; }
  pedido = pedido.filter(function (i) { return porId[i.id] && porId[i.id].opcoes[i.op]; });
  function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(pedido)); } catch (e) { /* sem armazenamento: segue em memória */ } }

  /* ---------- Links fixos ---------- */
  document.querySelectorAll("[data-whats]").forEach(function (a) {
    a.href = waLink("Olá, LuBella! Vim pelo site e queria tirar uma dúvida.");
    a.target = "_blank"; a.rel = "noopener";
  });
  $("#link-insta").href = "https://instagram.com/" + C.instagram;
  $("#slogan").textContent = C.slogan;
  $("#cidade").textContent = C.cidade;

  /* ---------- Filtros ---------- */
  var filtroAtual = "todos";
  var cats = [{ id: "todos", nome: "Todos" }].concat(C.categorias.filter(function (c) {
    return produtos.some(function (p) { return p.categoria === c.id; });
  }));
  var boxFiltros = $("#filtros");
  cats.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "filtro"; b.textContent = c.nome;
    b.setAttribute("aria-pressed", c.id === filtroAtual ? "true" : "false");
    b.addEventListener("click", function () {
      filtroAtual = c.id;
      boxFiltros.querySelectorAll(".filtro").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      renderGrade();
    });
    boxFiltros.appendChild(b);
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
    lista.forEach(function (p) {
      var op = Math.min(p.padrao || 0, p.opcoes.length - 1);
      var card = document.createElement("article");
      var papel = p.categoria === "papelaria" || p.categoria === "cartoes";
      card.className = "produto" + (papel ? " produto--papelaria" : "");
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
              p.opcoes.map(function (o, i) { return '<option value="' + i + '"' + (i === op ? " selected" : "") + ">" + esc(o.nome) + " · " + brl(o.preco) + "</option>"; }).join("") +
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
      sel.addEventListener("change", function () { op = +sel.value; precoEl.innerHTML = infoPreco(p, op); });
      card.querySelectorAll("[data-q]").forEach(function (b) {
        b.addEventListener("click", function () { qtd = Math.max(1, Math.min(20, qtd + +b.dataset.q)); out.textContent = qtd; });
      });
      add.addEventListener("click", function () {
        adicionar(p.id, op, qtd);
        add.textContent = "Adicionado ✓"; add.classList.add("btn--ok");
        setTimeout(function () { add.textContent = "Adicionar ao pedido"; add.classList.remove("btn--ok"); }, 1600);
        qtd = 1; out.textContent = 1;
      });
      grade.appendChild(card);
    });
  }

  /* ---------- Pedido ---------- */
  function adicionar(id, op, qtd) {
    var ex = pedido.find(function (i) { return i.id === id && i.op === op; });
    if (ex) ex.qtd += qtd; else pedido.push({ id: id, op: op, qtd: qtd });
    salvar(); renderPedido();
  }
  function remover(idx) { pedido.splice(idx, 1); salvar(); renderPedido(); }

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
        '<div><p class="item__nome">' + esc(p.nome) + '</p><p class="item__det">' + i.qtd + " × " + esc(o.nome) + "</p></div>" +
        '<div class="item__acoes"><span class="item__preco">' + brl(o.preco * i.qtd) + '</span><button type="button" class="item__rem">Remover</button></div>';
      $(".item__rem", li).addEventListener("click", function () { remover(idx); });
      ul.appendChild(li);
    });
    $("#total").textContent = brl(total());
    $("#resumo-obs").textContent = pagamento() === "cartao"
      ? "Inclui 5% do cartão no crédito à vista. Parcelado tem o juro da maquininha. Valor final confirmado no WhatsApp."
      : "Sinal de 50% no Pix para começar. Valor final confirmado no WhatsApp.";
  }

  document.querySelectorAll('input[name="pagamento"]').forEach(function (r) { r.addEventListener("change", renderPedido); });

  var painel = $("#painel");
  $("#abrir-pedido").addEventListener("click", function () {
    if (painel.showModal) painel.showModal(); else painel.setAttribute("open", "");
  });
  painel.addEventListener("click", function (e) { if (e.target === painel) painel.close(); });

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
  });

  /* ---------- FAQ ---------- */
  var faq = $("#faq");
  C.faq.forEach(function (q) {
    var d = document.createElement("details");
    d.innerHTML = "<summary>" + esc(q.p) + "</summary><p>" + esc(q.r) + "</p>";
    faq.appendChild(d);
  });

  renderGrade();
  renderPedido();
})();

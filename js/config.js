/* =====================================================================
   LuBella Ateliê — ARQUIVO DE CONFIGURAÇÃO
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que a Kamilly precisa editar no dia a dia.
   - Preços: use ponto no lugar da vírgula (89.90 = R$ 89,90).
   - Fotos: coloque a foto na pasta /img e troque o nome em "imagem".
   - Para esconder um produto sem apagar: mude "ativo: true" para "ativo: false".
   - Depois de salvar no GitHub, o site atualiza sozinho em 1 a 2 minutos.
   ===================================================================== */

window.LUBELLA = {
  /* ---------- Dados da loja ---------- */
  nome: "LuBella Ateliê",
  whatsapp: "5521996502841",          // 55 + DDD + número, só dígitos
  instagram: "atelie.lubella",
  cidade: "Rio de Janeiro, RJ",
  slogan: "Seu momento, nossa arte, uma lembrança para sempre.",
  acrescimoCartao: 0.05,               // 5% a mais quando a cliente escolhe cartão
  pedidoMinimo: 40,                    // valor mínimo do pedido em R$

  /* ---------- Faixa de aviso no topo do site ----------
     Use para datas especiais (Natal, Dia das Mães, volta às aulas).
     Para esconder a faixa, deixe vazio: aviso: ""                         */
  aviso: "🎄 Pedidos de Natal abertos! Garanta sua data: monte o pedido aqui e envie pelo WhatsApp.",

  /* ---------- "Para que é o seu pedido?" ----------
     Cada cartão leva a cliente para uma categoria do catálogo.           */
  ocasioes: [
    { emoji: "🎁", titulo: "Presentear alguém",   texto: "Fotos da família, do casal ou dos amigos na geladeira.", categoria: "imas" },
    { emoji: "🎈", titulo: "Festa ou evento",     texto: "Lembrancinhas com foto para aniversário, formatura e chá.", categoria: "lembrancas" },
    { emoji: "🎄", titulo: "Natal",               texto: "Estrela com foto para a árvore ou para dar de presente.", categoria: "datas" },
    { emoji: "✏️", titulo: "Volta às aulas",       texto: "Etiquetas com nome que aguentam lavagem.", categoria: "papelaria" },
    { emoji: "💼", titulo: "Meu negócio",         texto: "Cartões de visita e adesivos com a sua marca.", categoria: "cartoes" }
  ],

  /* ---------- Sugestão no pedido ("combina com") ----------
     Quando o produto da esquerda está no pedido, o site sugere o da direita. */
  sugestoes: {
    "foto-imas": "estrela-natal",
    "estrela-natal": "foto-imas",
    "lembrancinha-evento": "papelaria-festa",
    "papelaria-festa": "lembrancinha-evento",
    "etiquetas-escolares": "foto-imas",
    "cartao-visita": "adesivos-negocio",
    "adesivos-negocio": "cartao-visita"
  },

  /* ---------- Filtros do catálogo (a ordem aqui é a ordem na tela) ---------- */
  categorias: [
    { id: "imas",       nome: "Foto-ímãs" },
    { id: "lembrancas", nome: "Lembrancinhas" },
    { id: "datas",      nome: "Datas especiais" },
    { id: "papelaria",  nome: "Papelaria e etiquetas" },
    { id: "cartoes",    nome: "Cartões de visita" }
  ],

  /* ---------- Produtos ----------
     opcoes: cada kit/tamanho com nome, preço e (opcional) unidades.
     Quando "unidades" existe, o site mostra o preço por unidade.
     padrao: posição da opção que já vem selecionada (0 = primeira).
     selo: texto pequeno de destaque (ou deixe "").                       */
  produtos: [
    {
      id: "foto-imas",
      ativo: true,
      categoria: "imas",
      nome: "Foto-ímãs personalizados",
      descricao: "Suas fotos em ímãs de ≈5,5 cm com acabamento brilhante e base magnética firme. Pode misturar fotos no mesmo kit.",
      imagem: "img/foto-imas-kit.jpg",
      alt: "Vários foto-ímãs quadrados com fotos de família e viagem sobre uma base de corte rosa",
      selo: "Mais vendido",
      unidadeNome: "ímã",
      padrao: 3,
      opcoes: [
        { nome: "Avulso (1 ímã)", preco: 12.90, unidades: 1 },
        { nome: "Kit 4 ímãs",     preco: 46.90, unidades: 4 },
        { nome: "Kit 6 ímãs",     preco: 66.90, unidades: 6 },
        { nome: "Kit 9 ímãs",     preco: 89.90, unidades: 9 },
        { nome: "Kit 12 ímãs",    preco: 114.90, unidades: 12 },
        { nome: "Kit 20 ímãs",    preco: 179.90, unidades: 20 },
        { nome: "Kit 30 ímãs",    preco: 254.90, unidades: 30 }
      ]
    },
    {
      id: "lembrancinha-evento",
      ativo: true,
      categoria: "lembrancas",
      nome: "Lembrancinha com cartela",
      descricao: "Foto-ímã + cartela com a arte do tema + saquinho transparente. Para aniversário, formatura ABC, maternidade e chá de bebê.",
      imagem: "img/lembrancinha-formatura.jpg",
      alt: "Lembrancinha de formatura ABC: cartela azul com capelo e lápis e um foto-ímã do formando",
      selo: "",
      unidadeNome: "lembrancinha",
      padrao: 1,
      opcoes: [
        { nome: "15 unidades", preco: 194.90, unidades: 15 },
        { nome: "30 unidades", preco: 359.90, unidades: 30 },
        { nome: "50 unidades", preco: 549.90, unidades: 50 }
      ],
      observacao: "Foto e nome diferentes em cada unidade: + R$ 1,50 por unidade (combinamos no WhatsApp)."
    },
    {
      id: "estrela-natal",
      ativo: true,
      categoria: "datas",
      nome: "Estrela de Natal com foto",
      descricao: "Estrela acrílica com sua foto, pérolas dentro e laço. Pronta para pendurar na árvore ou dar de presente.",
      imagem: "img/estrela-natal-kit.jpg",
      alt: "Mão segurando estrela acrílica de Natal com foto de família, pérolas e laço dourado",
      selo: "Natal",
      unidadeNome: "estrela",
      padrao: 0,
      opcoes: [
        { nome: "1 estrela",                 preco: 32.90, unidades: 1 },
        { nome: "2 estrelas",                preco: 54.90, unidades: 2 },
        { nome: "Kit família (3 estrelas)",  preco: 74.90, unidades: 3 }
      ],
      observacao: "Para 10 ou mais (escola, equipe, empresa): R$ 22,90 cada."
    },
    {
      id: "etiquetas-escolares",
      ativo: true,
      categoria: "papelaria",
      nome: "Etiquetas escolares à prova d'água",
      descricao: "Etiquetas em vinil com o nome e o tema da criança, para lápis, cadernos, potes e garrafinha.",
      imagem: "img/placeholder-etiquetas-escolares.svg",
      alt: "Ilustração de cartela de etiquetas escolares com nome",
      selo: "Volta às aulas",
      unidadeNome: "",
      padrao: 1,
      opcoes: [
        { nome: "Kit P (~60 etiquetas)",  preco: 42.90 },
        { nome: "Kit M (~110 etiquetas)", preco: 64.90 },
        { nome: "Kit G (~160 etiquetas)", preco: 89.90 }
      ],
      observacao: "2º kit para irmão no mesmo pedido: 15% de desconto."
    },
    {
      id: "papelaria-festa",
      ativo: true,
      categoria: "papelaria",
      nome: "Papelaria de festa",
      descricao: "Topo de bolo, tags e adesivos no tema da festa. No kit completo, caixinhas montadas e placa de boas-vindas.",
      imagem: "img/placeholder-papelaria-festa.svg",
      alt: "Ilustração de topo de bolo com nome e caixinhas de lembrancinha",
      selo: "",
      unidadeNome: "",
      padrao: 0,
      opcoes: [
        { nome: "Kit básico",   preco: 94.90 },
        { nome: "Kit completo", preco: 199.90 }
      ]
    },
    {
      id: "adesivos-negocio",
      ativo: true,
      categoria: "papelaria",
      nome: "Adesivos para o seu negócio",
      descricao: "Adesivos redondos ou quadrados de 4 cm com a sua marca, para embalagens, potes e sacolas. Arte simples inclusa.",
      imagem: "img/placeholder-adesivos-negocios.svg",
      alt: "Ilustração de cartela de adesivos redondos de marca",
      selo: "",
      unidadeNome: "adesivo",
      padrao: 0,
      opcoes: [
        { nome: "300 adesivos", preco: 79.90, unidades: 300 },
        { nome: "500 adesivos", preco: 109.90, unidades: 500 }
      ],
      observacao: "100 adesivos junto com cartões de visita: + R$ 29,90."
    },
    {
      id: "cartao-visita",
      ativo: true,
      categoria: "cartoes",
      nome: "Cartões de visita",
      descricao: "Couchê 300 g, frente e verso, laminação fosca. A arte é criada com você e passa por 2 ajustes inclusos.",
      imagem: "img/placeholder-cartao-de-visita.svg",
      alt: "Ilustração de dois cartões de visita",
      selo: "",
      unidadeNome: "cartão",
      padrao: 1,
      opcoes: [
        { nome: "250 cartões",   preco: 119.90, unidades: 250 },
        { nome: "500 cartões",   preco: 139.90, unidades: 500 },
        { nome: "1.000 cartões", preco: 179.90, unidades: 1000 }
      ],
      observacao: "Verniz localizado: + R$ 60,00."
    }
  ],

  /* ---------- Perguntas frequentes ---------- */
  faq: [
    { p: "Qual é o prazo de produção?",
      r: "Contamos a partir da aprovação da arte e do sinal: foto-ímãs, 3 a 5 dias úteis; lembrancinhas, 7 a 10 dias úteis; etiquetas escolares, 5 a 7 dias úteis; cartões e adesivos, 7 a 12 dias úteis. Em datas como Natal e Dia das Mães divulgamos uma data-limite para pedidos." },
    { p: "Como recebo meu pedido?",
      r: "Você pode retirar com hora marcada, sem custo, ou pedir um motoboy por aplicativo (o frete é por sua conta). Para fora do Rio, enviamos pelos Correios com código de rastreio." },
    { p: "Quais as formas de pagamento?",
      r: "Pix (preço da tabela) ou cartão por link de pagamento (5% a mais no crédito à vista; parcelado com o juro da maquininha). Pedimos 50% de sinal para começar e o restante na entrega ou antes do envio. Pedidos até R$ 60 são pagos 100% antes." },
    { p: "Posso misturar fotos no mesmo kit?",
      r: "Pode! Cada ímã do kit pode ter uma foto diferente. Nas lembrancinhas, o preço considera a mesma foto em todas; foto e nome diferentes em cada uma custam R$ 1,50 a mais por unidade." },
    { p: "Vejo como vai ficar antes de produzir?",
      r: "Sim. Enviamos uma prévia da arte pelo WhatsApp. Você confere nomes, datas e o enquadramento das fotos e pode pedir até 2 ajustes sem custo. A produção só começa depois da sua aprovação." },
    { p: "O ímã dura? Como cuidar?",
      r: "O ímã tem capa protetora brilhante, parte metálica e base de plástico com manta magnética. Para durar mais, limpe com pano seco ou levemente úmido, sem álcool, e evite sol direto o dia todo." },
    { p: "As etiquetas escolares saem na lavagem?",
      r: "São em vinil à prova d'água e aguentam lavagem à mão. Cole em superfície limpa e seca, aperte bem e espere 24 horas antes de molhar. Evite lava-louça e esponja do lado áspero. Não são para roupas." },
    { p: "Vocês fazem pedidos grandes para escola ou empresa?",
      r: "Fazemos. Lembrancinhas acima de 50 unidades, estrelas de Natal a partir de 10 e brindes para equipes têm preço especial. Chame no WhatsApp com a quantidade e a data." },
    { p: "Posso usar a foto que já postei no Instagram?",
      r: "Pode, mas a qualidade costuma cair. O ideal é mandar a foto original do celular, como documento no WhatsApp. Veja as dicas em \"Como funciona\"." }
  ]
};

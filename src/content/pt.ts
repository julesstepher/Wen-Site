// Textos do site em português.
// Para incluir inglês e francês, crie en.ts e fr.ts com a mesma estrutura
// (versões finais escritas por redatores nativos, conforme o brandbook).

export const pt = {
  nav: {
    links: [
      { label: "Sobre", href: "#sobre" },
      { label: "Ecossistema", href: "#ecossistema" },
      { label: "Como trabalhamos", href: "#como-trabalhamos" },
      { label: "Investidores e parceiros", href: "#investidores" },
    ],
    cta: "Fale com a gente",
    languages: { current: "PT", soon: ["EN", "FR"], soonLabel: "em breve" },
  },
  hero: {
    eyebrow: "WEN Corporate Technologies",
    title: "Conectamos o cotidiano à oportunidade financeira.",
    subtitle:
      "Comida, transporte e pagamentos num só ecossistema digital, feito para o Haiti e para a diáspora.",
    primary: { label: "Para investidores", href: "#investidores" },
    secondary: { label: "Para parceiros", href: "#parceiros" },
  },
  why: {
    eyebrow: "Por que existimos",
    statement:
      "No Haiti, o dia a dia ainda depende de dinheiro em espécie e de intermediários caros.",
    text: [
      "Pedir uma refeição, atravessar a cidade ou mandar dinheiro para a família costuma significar apps separados, taxas pouco claras e alguém no meio do caminho.",
      "Nossa missão é digitalizar as atividades econômicas do dia a dia no Haiti e conectá-las à diáspora, com tecnologia simples, segura e feita para a realidade local.",
    ],
    today: {
      label: "Hoje",
      items: [
        "Dinheiro em espécie em quase toda compra",
        "Intermediários cobrando em cada transferência",
        "Apps separados que não conversam entre si",
      ],
    },
    withWen: {
      label: "Com a wen",
      items: [
        "Pagar e receber pelo celular",
        "Taxas mostradas antes de confirmar",
        "Um ecossistema em que cada serviço fortalece o outro",
      ],
    },
  },
  ecosystem: {
    eyebrow: "Nosso ecossistema",
    title: "Um ecossistema para comer, se deslocar e pagar.",
    text: "Cada serviço wen fortalece o outro: o que você faz no dia a dia abre portas para a sua vida financeira.",
    nodes: {
      food: { name: "WenFood", verb: "Comer" },
      move: { name: "WenMove", verb: "Se deslocar" },
      pay: { name: "WenPay", verb: "Pagar e receber" },
    },
  },
  apps: {
    eyebrow: "Nossos apps",
    title: "Feitos para o dia a dia no Haiti.",
    text: "Três apps, uma família. Cada um resolve uma necessidade real hoje e se conecta aos outros amanhã.",
    items: [
      {
        id: "food",
        category: "Comer",
        name: "WenFood",
        description:
          "Peça em restaurantes e mercados locais e receba com os entregadores da WenMove.",
        features: [
          "Restaurantes e mercados locais",
          "Acompanhamento do pedido em tempo real",
          "Pague em dinheiro ou com WenPay",
        ],
      },
      {
        id: "move",
        category: "Se deslocar",
        name: "WenMove",
        description:
          "Corridas e entregas de moto ou de carro, com o preço mostrado antes de confirmar.",
        features: [
          "Corridas de moto e de carro",
          "Encomendas e entregas",
          "Preço fechado, sem pechincha",
        ],
      },
      {
        id: "pay",
        category: "Pagar e receber",
        name: "WenPay",
        description:
          "Pague comerciantes, receba da família no exterior e acompanhe cada gourde, com taxas claras.",
        features: [
          "Pagamento por QR em comércios locais",
          "Dinheiro enviado pela diáspora",
          "Sem taxas escondidas",
        ],
      },
    ] as const,
  },
  values: {
    eyebrow: "Como trabalhamos",
    title: "Cinco princípios, na prática.",
    hint: "Abra um princípio para ver como ele aparece nos nossos produtos.",
    inPractice: "Na prática",
    items: [
      {
        title: "Feito para o Haiti",
        text: "Toda decisão começa pela realidade local: idioma, moeda, conectividade e jeito de pagar.",
        caption:
          "Kreyòl e francês em primeiro lugar, preços em gourdes e telas leves para conexões lentas.",
      },
      {
        title: "Confiança visível",
        text: "Preço, taxas e regras aparecem antes de qualquer decisão. Nada de letra miúda.",
        caption: "A taxa e o total aparecem antes de confirmar. Nunca depois.",
      },
      {
        title: "Conexão que gera valor",
        text: "Cada produto fortalece o outro, e cada pessoa fortalece a rede.",
        caption: "Um pedido da WenFood, entregue pela WenMove e pago com WenPay.",
      },
      {
        title: "Simples de verdade",
        text: "Se precisa de manual, ainda não está pronto.",
        caption: "Mensagens que explicam o que fazer, em vez de códigos de erro.",
      },
      {
        title: "Inclusão como ponto de partida",
        text: "Desenhado para quem está fora do sistema financeiro, não como exceção.",
        caption: "Começar pede só o número de telefone.",
      },
    ],
  },
  partners: {
    eyebrow: "Investidores e parceiros",
    title: "Construindo a infraestrutura digital da economia haitiana.",
    cards: [
      {
        id: "investidores-card",
        title: "Investidores e reguladores",
        text: "Visão de longo prazo, governança sólida e crescimento responsável, do Haiti à diáspora.",
        cta: "Falar com relações com investidores",
        topic: "investidor",
      },
      {
        id: "parceiros",
        title: "Parceiros",
        text: "Bancos, instituições, comerciantes e entregadores: ferramentas e oportunidades de renda para crescer com a gente.",
        cta: "Quero ser parceiro",
        topic: "parceiro",
      },
    ],
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos conversar.",
    text: "Conte quem você é e como gostaria de trabalhar com a wen. Nossa equipe responde em breve.",
    fields: {
      name: { label: "Nome", placeholder: "Seu nome completo" },
      email: { label: "E-mail", placeholder: "nome@empresa.com" },
      org: { label: "Organização", placeholder: "Empresa ou instituição" },
      topic: {
        label: "Você é",
        placeholder: "Escolha uma opção",
        options: [
          { value: "investidor", label: "Investidor" },
          { value: "parceiro", label: "Parceiro" },
          { value: "imprensa", label: "Imprensa" },
          { value: "outro", label: "Outro" },
        ],
      },
      message: { label: "Mensagem", placeholder: "Como podemos trabalhar juntos?" },
    },
    errors: {
      name: "Só falta seu nome para continuar.",
      email: "Confira seu e-mail: parece faltar o @ ou o domínio.",
      topic: "Escolha uma opção para sabermos com quem falar.",
      message: "Escreva uma mensagem curta para continuar.",
    },
    submit: "Enviar mensagem",
    notReady:
      "Obrigado! O envio pelo site será ativado em breve. Sua mensagem ainda não foi enviada.",
  },
  footer: {
    signature: "Conectamos o cotidiano à oportunidade financeira.",
    columns: [
      {
        title: "Empresa",
        links: [
          { label: "Sobre", href: "#sobre" },
          { label: "Como trabalhamos", href: "#como-trabalhamos" },
          { label: "Contato", href: "#contato" },
        ],
      },
      {
        title: "Ecossistema",
        links: [
          { label: "WenFood", href: "#apps" },
          { label: "WenMove", href: "#apps" },
          { label: "WenPay", href: "#apps" },
        ],
      },
      {
        title: "Fale com a gente",
        links: [
          { label: "Investidores", href: "#investidores" },
          { label: "Parceiros", href: "#parceiros" },
          { label: "Imprensa", href: "#contato" },
        ],
      },
    ],
    copyright: "© 2026 WEN Corporate Technologies · wencorporate.com",
    privacy: { label: "Política de privacidade", href: "/privacidade" },
  },
};

export type Content = typeof pt;

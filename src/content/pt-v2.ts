// Versão teste (v2): estrutura inspirada na página atual do wencorporate.com,
// com o visual do Brandbook wen v1.0. Não substitui a versão principal.

export const ptV2 = {
  nav: {
    links: [
      { label: "Apps", href: "#apps" },
      { label: "Empresa", href: "#empresa" },
      { label: "Como atuamos", href: "#atuacao" },
      { label: "Contato", href: "#contato" },
    ],
    cta: "Falar com a wen",
  },
  hero: {
    eyebrow: "WEN Corporate Technologies",
    title: "Três apps. Uma empresa do Haiti.",
    text: "A wen faz a gestão do WenFood, do WenMove e do WenPay: comida, transporte e pagamentos com uma só conta.",
    cta: "Falar com a wen",
    facts: [
      { k: "Matriz", v: "Haiti" },
      { k: "Tecnologia", v: "Brasil" },
      { k: "Portfólio", v: "WenFood · WenMove · WenPay" },
      { k: "Estágio", v: "Pré-lançamento" },
    ],
  },
  apps: {
    eyebrow: "Nossos apps",
    title: "Cada app com a sua marca. Todos com a mesma conta.",
    items: [
      {
        id: "food",
        name: "WenFood",
        highlight: "Os restaurantes do bairro, a um toque.",
        text: "Peça em restaurantes e mercados locais e acompanhe a entrega em tempo real.",
        meta: [
          { k: "Segmento", v: "Delivery de comida" },
          { k: "Para quem", v: "Clientes e restaurantes" },
          { k: "Conta", v: "Uma só para os três apps" },
        ],
        link: { label: "Abrir wen-food.com", href: "https://wen-food.com" },
      },
      {
        id: "move",
        name: "WenMove",
        highlight: "Gente e encomendas em movimento.",
        text: "Corridas e entregas de moto ou de carro, com o preço mostrado antes de confirmar.",
        meta: [
          { k: "Segmento", v: "Mobilidade e entregas" },
          { k: "Para quem", v: "Passageiros, remetentes e motoristas" },
          { k: "Conta", v: "Uma só para os três apps" },
        ],
        link: { label: "Abrir wen-move.com", href: "https://wen-move.com" },
      },
      {
        id: "pay",
        name: "WenPay",
        highlight: "Uma carteira para o dia a dia.",
        text: "Pague, receba e acompanhe cada gourde, com taxas mostradas antes de confirmar.",
        note: "Em fase de testes: tudo é simulado e nenhum dinheiro real circula.",
        meta: [
          { k: "Segmento", v: "Carteira digital" },
          { k: "Situação", v: "Em testes, simulada" },
          { k: "Conta", v: "Uma só para os três apps" },
        ],
        link: { label: "Abrir wen-pay.com", href: "https://wen-pay.com" },
      },
    ] as const,
  },
  company: {
    eyebrow: "Empresa",
    title: "Uma empresa, três operações.",
    card: { name: "wen", label: "Gestão dos aplicativos · Haiti" },
    products: [
      { id: "food", name: "WenFood", category: "Delivery de comida" },
      { id: "move", name: "WenMove", category: "Mobilidade e entregas" },
      { id: "pay", name: "WenPay", category: "Carteira digital" },
    ] as const,
    sites: [
      { tag: "Haiti", title: "Matriz", text: "A wen é sediada no Haiti.", data: [{ k: "NIF", v: "0028771533" }] },
      {
        tag: "Brasil",
        title: "Tecnologia",
        text: "Base de tecnologia em São Paulo, com a Metaquantics como representante.",
        data: [{ k: "CNPJ", v: "45.636.626/0001-27" }],
      },
    ],
    notice:
      "A plataforma está em pré-lançamento. O WenPay não é um banco e hoje não movimenta dinheiro real. Serviços financeiros reais só com licença própria ou parceiro regulado.",
  },
  howWeWork: {
    eyebrow: "Como atuamos",
    title: "Quatro regras que valem para os três apps.",
    items: [
      { n: "01", title: "Plataforma integrada", text: "Um único cadastro dá acesso ao WenFood, ao WenMove e ao WenPay." },
      { n: "02", title: "Uma marca por produto", text: "Cada app tem marca, site e equipe próprios, sob a mesma empresa." },
      { n: "03", title: "Responsabilidade financeira", text: "Serviços financeiros reais só com licença ou parceiro regulado." },
      { n: "04", title: "Transparência", text: "Cada app publica os próprios Termos de Uso e Política de Privacidade." },
    ],
  },
  footer: {
    text: "Empresa sediada no Haiti, com base de tecnologia no Brasil, que faz a gestão dos apps WenFood, WenMove e WenPay.",
    columns: [
      {
        title: "Aplicativos",
        links: [
          { label: "wen-food.com", href: "https://wen-food.com" },
          { label: "wen-move.com", href: "https://wen-move.com" },
          { label: "wen-pay.com", href: "https://wen-pay.com" },
        ],
      },
      {
        title: "Empresa",
        links: [
          { label: "Estrutura", href: "#empresa" },
          { label: "Como atuamos", href: "#atuacao" },
          { label: "Contato", href: "#contato" },
        ],
      },
    ],
    legal: "© 2026 WEN Corporate Technologies. O WenPay não é um banco e hoje não movimenta dinheiro real.",
    top: "Voltar ao topo",
  },
};

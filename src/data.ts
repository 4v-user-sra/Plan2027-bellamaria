export const openingData = {
  titlePrefix: "Retrospectiva 2026 & Planejamento",
  titleHighlight: "2027 (jan–jun)",
  client: "Bella Maria Pizzaria × V4 Company",
  projectSheet: [
    {
      label: "Cliente",
      value: "Bella Maria — pizzaria napoletana de alto padrão (salão + delivery próprio), Complexo Double, Barueri"
    },
    {
      label: "Decisor",
      value: "Rodrigo Assis · Filmmaker: Léo"
    },
    {
      label: "Squad V4",
      value: "Andreas, Manu, Giovanna, Stefanato, Sara"
    },
    {
      label: "Início",
      value: "Alinhamento 28/08/2026; kickoff 03/09 (contrato de 6 meses)"
    },
    {
      label: "Escopo",
      value: "Meta Ads, direção criativa, copys de anúncio e WhatsApp, funil do Cardápio Web e PDV, retenção/CRM"
    }
  ],
  timeline2026: [
    {
      month: "Set — Começo sem desconto agressivo",
      detail: "Campanhas de reconhecimento e vendas no Cardápio Web; Lookalike suspenso; 30 compras e R$ 3.990 em 10 dias."
    },
    {
      month: "Out — Melhor mês da história",
      detail: "Visita presencial com degustação; vídeo da fachada (ROAS 18x); convite delivery → salão com taça de vinho; 701 pedidos."
    },
    {
      month: "Nov — Ticket e experiência",
      detail: "Display de mesa (Triedro); série \"Da Farinha à Mesa\"; noite VIP de quarta; refri cortesia seg–qui; ROAS 11,25x na campanha de vendas; Black Friday via WhatsApp."
    },
    {
      month: "Dez — Cannoli e reforma",
      detail: "Captação dos kits de cannoli; recesso 21/12–05/01 com reforma da cozinha."
    }
  ]
};

export interface FunnelStepMetric {
  label: string;
  volume: string;
  rate: string;
  barShare: number;
}

export interface PerformanceCardMetric {
  label: string;
  value: string;
  detail: string;
  fillPercent: number;
  subLabel?: string;
}

export const performance2026Data = {
  eyebrow: "01 · Faturamento, Contas de Mídia & Resultados de 2026",
  title: "Faturamento & Mídia 2026",
  subtitle: "Meta Ads (CA Bella Maria, 15/09–04/12) — Google Ads pausado em comum acordo.",
  featuredRevenue: {
    eyebrow: "Faturamento Atribuído · Cardápio Web",
    numericValue: 44793.95,
    decimals: 2,
    prefix: "R$ ",
    suffix: "",
    unitNote: "330 compras · Ticket R$ 135,74 · ROAS 5,0x · CPA R$ 27.",
    goalPercent: 45,
    goalLabel: "Recorde da casa em outubro: 701 pedidos (delivery 41%, retirada 29%, salão 29%)"
  },
  funnelComparison: {
    title: "Funil Cardápio Web (15/09–04/12)",
    subtitle: "330 compras atribuídas · Faturamento R$ 44.793,95 · Ticket R$ 135,74 · ROAS 5,0x · CPA R$ 27",
    rows: [
      {
        label: "Abertura do cardápio",
        volume: "3.107",
        rate: "—",
        barShare: 100
      },
      {
        label: "Adição ao carrinho",
        volume: "956",
        rate: "30,8%",
        barShare: 30.8
      },
      {
        label: "Checkout",
        volume: "415",
        rate: "43,4%",
        barShare: 43.4
      },
      {
        label: "Compra",
        volume: "330",
        rate: "79,5%",
        barShare: 79.5
      }
    ] as FunnelStepMetric[]
  },
  cards: [
    {
      label: "Investimento",
      value: "R$ 8.921,93",
      detail: "CA Bella Maria (15/09–04/12)",
      fillPercent: 89,
      subLabel: "Google Ads pausado em comum acordo"
    },
    {
      label: "Impressões",
      value: "1.863.885",
      detail: "Entrega em Meta Ads",
      fillPercent: 95
    },
    {
      label: "Alcance / Freq.",
      value: "512.109",
      detail: "Frequência 3,64",
      fillPercent: 78
    },
    {
      label: "Cliques / CTR",
      value: "5.944",
      detail: "CTR 0,32% (cliques no link)",
      fillPercent: 64
    },
    {
      label: "CPC / CPM",
      value: "R$ 1,50",
      detail: "CPM R$ 4,79",
      fillPercent: 72
    },
    {
      label: "ROAS & CPA",
      value: "5,0x",
      detail: "CPA R$ 27 · Ticket R$ 135,74",
      fillPercent: 83,
      subLabel: "330 compras no Cardápio Web"
    }
  ] as PerformanceCardMetric[],
  monthlyBreakdown:
    "Por mês: set (13 dias) 30 pedidos, R$ 3.990 · out 134 pedidos, R$ 18.962 (ROAS 5x) · nov (até 23/11) 93 pedidos, R$ 12 mil+ (cardápio 10,5x). Recorde da casa em outubro: 701 pedidos (delivery 41%, retirada 29%, salão 29%).",
  pendingValidation:
    "Novembro fechado e parcial de dezembro (até 20/12); resultado da Black Friday no WhatsApp (10.000 disparos); faturamento total mensal da casa (para medir a meta de R$ 100 mil); ticket real do salão; quantos clientes do delivery foram ao salão com a taça de vinho."
};

export interface CreativeWin {
  id: string;
  badge: string;
  title: string;
  offerTested: string;
  visualStat: string;
  visualPercent: number;
  imageSrc?: string;
  imageAlt?: string;
  metrics: { label: string; value: string }[];
}

export const winsSectionData = {
  eyebrow: "02 · Criativos Campeões & Provas Visuais",
  title: "Os 3 Melhores Criativos de 2026",
  subtitle: "Os três criativos de maior impacto em alcance, volume de compras e retorno sobre investimento.",
  creatives: [
    {
      id: "win-calabresa",
      badge: "Criativo #01 · Alcance & Eficiência",
      title: "Pizza de Calabresa",
      offerTested: "Peça visual de alto apelo com foco em alcance massivo e baixo custo de entrega.",
      visualStat: "161.650 pessoas",
      visualPercent: 92,
      imageSrc: "/assets/aistudio/image_4cd70c72.png",
      imageAlt: "Anúncio Bella Maria Pizzaria — Pizza de Calabresa",
      metrics: [
        { label: "Volume de alcance", value: "161.650 pessoas" },
        { label: "Impressões", value: "389.650" },
        { label: "CPM", value: "R$ 3,95" }
      ]
    },
    {
      id: "win-sua-pizza-saindo",
      badge: "Criativo #02 · Volume de Compras",
      title: "Sua Pizza Saindo",
      offerTested: "Bastidores reais da pizza saindo do forno com alta conversão direta no Cardápio Web.",
      visualStat: "ROAS 8,43x",
      visualPercent: 90,
      imageSrc: "/assets/aistudio/image_b924a1f4.png",
      imageAlt: "Anúncio Bella Maria Pizzaria — Sua Pizza Saindo",
      metrics: [
        { label: "Valor de conversão atribuído", value: "R$ 10.945,05" },
        { label: "ROAS", value: "8,43x" },
        { label: "Compras registradas", value: "81" },
        { label: "Custo por compra", value: "R$ 16,03" }
      ]
    },
    {
      id: "win-fachada-double",
      badge: "Criativo #03 · Maior Retorno",
      title: "Fachada (Double Mall)",
      offerTested: "Captação na fachada do Double Mall destacando a loja física e a caixa Bella Maria.",
      visualStat: "ROAS 12,73x",
      visualPercent: 96,
      imageSrc: "/assets/aistudio/image_dda3ef5f.png",
      imageAlt: "Anúncio Bella Maria Pizzaria — Fachada Double Mall",
      metrics: [
        { label: "Faturamento atrelado", value: "R$ 3.930,00" },
        { label: "ROAS atribuído", value: "12,73x" },
        { label: "Conversas registradas", value: "29" },
        { label: "Menor custo por venda", value: "R$ 10,54" }
      ]
    }
  ] as CreativeWin[],
  businessContext: {
    eyebrow: "Falta Levantar / Confirmar",
    title: "Provas Visuais, Métricas & Segmentação",
    highlights: [
      {
        label: "Acervo de Vídeos",
        value: "Prints/links do vídeo da fachada e dos 4 vídeos compilados do acervo do Léo."
      },
      {
        label: "Métricas por Criativo",
        value: "Hook, Hold, CTR, CPC, CPM, CPA e ROAS por peça criativa."
      },
      {
        label: "Bairros & Perfil",
        value: "Bairros/condomínios e idades com menor custo por compra."
      }
    ]
  }
};

export interface LearningPointItem {
  title: string;
  detail: string;
}

export const learningsSectionData = {
  eyebrow: "03 · Aprendizados",
  title: "O Que Funcionou Bem × O Que Não Funcionou",
  subtitle: "Principais aprendizados de mídia, segmentação e operação em 2026.",
  workedWell: {
    tag: "Validado em 2026",
    title: "Funcionou bem",
    points: [
      {
        title: "Vídeo da fachada e do ambiente (Double)",
        detail: "23 compras com R$ 178 investidos, ROAS 18x. O maior campeão do período."
      },
      {
        title: "Público aberto bem geolocalizado + criativo apetitoso",
        detail:
          "Foi a base do resultado. O funil fechou com ROAS 5,0x e CPA de R$ 27 (330 compras, R$ 44.793,95 atribuídos para R$ 8.921,93 investidos)."
      }
    ] as LearningPointItem[]
  },
  didNotWork: {
    tag: "Pontos de Atenção",
    title: "Não funcionou",
    points: [
      {
        title: "Lookalike 1%",
        detail: "CPA de R$ 33,78 a R$ 35, bem acima do público aberto. Foi suspenso."
      },
      {
        title: "Cartão do Meta falhando",
        detail: "Interrompeu campanhas aumentando o tempo de aprendizado das campanhas."
      }
    ] as LearningPointItem[]
  }
};

export interface TimelinePhaseItem {
  label: string;
  value: string;
  detail: string;
}

export const projectTimeline2026Data = {
  eyebrow: "04 · Volume de Entregas 2026",
  title: "Volume de Entregas 2026",
  subtitle: "Frentes, volume de mídia e entregas realizadas ao longo do projeto em 2026.",
  phases: [
    {
      label: "Campanhas Meta",
      value: "12",
      detail: "Reconhecimento, vendas, remarketing, seguidores e Aldeia da Serra."
    },
    {
      label: "Impressões entregues",
      value: "1,86 mi",
      detail: "512 mil pessoas alcançadas e 5.944 cliques no link (15/09–04/12)."
    },
    {
      label: "Compras no Cardápio Web",
      value: "330",
      detail: "R$ 44,8 mil atribuídos, ROAS 5,0x, CPA R$ 27."
    },
    {
      label: "PDV",
      value: "Triedro & NFC",
      detail: "Copy do display de 3 faces, plaquinhas e ímãs NFC."
    }
  ] as TimelinePhaseItem[]
};

export interface MediaScaleStage {
  stage: string;
  budget: string;
  leadsRange: string;
  qualification: string;
  barPercent: number;
}

export interface NewIdeaItem {
  id: string;
  number: string;
  origin: "reprise" | "new";
  originLabel: string;
  title: string;
  whatItIs: string;
  copy?: string;
}

export interface InnovationFront {
  id: string;
  frontLabel: string;
  frontTitle: string;
  ideas: NewIdeaItem[];
}

export const goals2027Data = {
  eyebrow: "05 · Visão 2027, Metas & Novas Ideias",
  title: "Visão 2027, Metas & Novas Ideias",
  expansion: {
    targetRevenue: 150,
    revenueLabel: "R$ 150.000 mensais",
    mediaBudget: "R$ 3.000 a R$ 4.000 mensais",
    cpaLabel: "CPA abaixo de R$ 15",
    roasCalc: "ROAS estimado: ~42,8x",
    scalePercent: 85
  },
  mediaScale: {
    eyebrow: "Desdobramento Proposto até Junho (Validar)",
    title: "Alavancas de Crescimento & Critério de Escala",
    subtitle:
      "Critério de escala: verba sobe de R$ 3 mil para R$ 4 mil quando o ROAS do cardápio ficar ≥ 6x por 2 semanas sem estourar o forno.",
    stages: [
      {
        stage: "Cannoli diurno",
        budget: "+R$ 10 mil/mês",
        leadsRange: "Proposto até jun",
        qualification: "Nova faixa de receita (12h às 18h) com kits de 2/4/8 sem pressionar o forno noturno.",
        barPercent: 85
      },
      {
        stage: "Ticket de salão (Triedro, minibar)",
        budget: "+R$ 8 mil/mês",
        leadsRange: "Proposto até jun",
        qualification: "Aumento de consumo e ticket médio por mesa com display Triedro e minibar.",
        barPercent: 68
      },
      {
        stage: "Novos condomínios de Alphaville e creators",
        budget: "+R$ 7 mil/mês",
        leadsRange: "Proposto até jun",
        qualification: "Captação qualificada por condomínio e prova social com criadores locais.",
        barPercent: 60
      }
    ] as MediaScaleStage[]
  },
  newIdeasSection: {
    eyebrow: "Inovações & Novas Frentes 2027",
    title: "O melhor mês da história (701 pedidos) aconteceu com 3 dias da semana quase vazios. 2027 é sobre encher esses dias.",
    subtitle:
      "Nenhuma ideia usa desconto agressivo — regra combinada no kickoff — e todas levam em conta o forno lotado nas sextas e sábados.",
    legend: {
      reprise: "↺ Já apareceu em 2026 e volta com nova roupagem",
      newIdea: "★ Nova frente para 2027"
    },
    fronts: [
      {
        id: "frente-1",
        frontLabel: "Frente 1",
        frontTitle: "Encher terça, quarta e domingo (sem tocar no fim de semana)",
        ideas: [
          {
            id: "noite-vip-quarta",
            number: "01",
            origin: "reprise",
            originLabel: "↺ Volta com nova roupagem",
            title: "Noite VIP de Quarta",
            whatItIs:
              "Jantar mensal só para convidados, os clientes com 5 ou mais pedidos. O Rodrigo apresenta a Pizza do Mês antes de ela ir ao cardápio, com harmonização.",
            copy:
              "Seus melhores clientes já gostam de você. Vamos fazê-los sentir que fazem parte da casa, e eles vão trazer amigos numa quarta-feira que hoje está vazia."
          },
          {
            id: "oficina-napoletana",
            number: "02",
            origin: "new",
            originLabel: "★ Nova para 2027",
            title: "Oficina Napoletana",
            whatItIs:
              "Aula prática para o grupo mais fiel da casa, só com convite. Os clientes abrem a própria massa, aprendem sobre os 48h de fermentação, a farinha Caputo e o ponto do forno, e depois sentam para comer o que fizeram.",
            copy:
              "Oportunidade de expansão de relacionamento, além de somente a refeição já conhecida por este cohort."
          }
        ]
      },
      {
        id: "frente-2",
        frontLabel: "Frente 2",
        frontTitle: "Novas receitas com o forno que já existe",
        ideas: [
          {
            id: "cannoli-bella-maria",
            number: "04",
            origin: "reprise",
            originLabel: "↺ Volta com nova roupagem",
            title: "Cannoli Bella Maria (horário diurno)",
            whatItIs:
              "Kits de 2, 4 e 8 unidades das 12h às 18h, para retirada e delivery, e versão presenteável em Páscoa, Dia das Mães e outras datas.",
            copy:
              "A cozinha fica parada até a noite. O Cannoli transforma a tarde em receita e coloca a marca na casa de quem ainda não provou a pizza."
          },
          {
            id: "almoco-executivo-alphaville",
            number: "05",
            origin: "new",
            originLabel: "★ Nova para 2027",
            title: "Almoço Executivo Alphaville",
            whatItIs:
              "Pizzas individuais e cannoli para reuniões e almoços de empresas do Alphaville, com pedido antecipado e entrega na hora marcada.",
            copy:
              "O mesmo forno, outro público e outro horário. As empresas pedem em volume e repetem toda semana."
          }
        ]
      },
      {
        id: "frente-3",
        frontLabel: "Frente 3",
        frontTitle: "Retenção da base (80% de recompra e NPS de 94 a 96)",
        ideas: [
          {
            id: "clube-aniversariantes",
            number: "07",
            origin: "reprise",
            originLabel: "↺ Volta com nova roupagem",
            title: "Clube de Aniversariantes",
            whatItIs:
              "Pizza de cortesia no mês do aniversário, para consumo no salão com a mesa. A data é captada na nova plataforma e retornada para a campanha em segmentação isolada."
          }
        ]
      },
      {
        id: "frente-4",
        frontLabel: "Frente 4",
        frontTitle: "Marca e gestão",
        ideas: [
          {
            id: "embalagem-conta-historia",
            number: "11",
            origin: "new",
            originLabel: "★ Nova para 2027",
            title: "Embalagem que Conta a História",
            whatItIs:
              "Um cartão com QR code na caixa dourada, com a história da casa, um vídeo de 30 segundos, um convite para o salão e um pedido de avaliação no Google.",
            copy:
              "Toda entrega é uma mídia que já chegou na casa do cliente. Hoje ela só leva a pizza; em 2027 ela traz o cliente para o salão."
          }
        ]
      }
    ] as InnovationFront[],
    roadmapLayers: {
      logic: "Problema → Ideia → Quanto soma por mês → O que precisamos do Rodrigo (caminho direto ao Step 1 de R$ 100 mil/mês).",
      startsJanuary: "Cannoli Bella Maria (diurno), Clube de Aniversariantes, Embalagem com QR Code e Noite VIP de Quarta.",
      buildsToJune: "Oficina Napoletana e Almoço Executivo Alphaville.",
      decisionPrompt: "Quais 3 dessas começamos na reabertura de 06/01?"
    },
    pendingValidation:
      "Preço e margem dos kits de cannoli; regras do clube de aniversariantes; vinícola parceira."
  }
};

export interface CampaignDetailField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CampaignCardItem {
  title: string;
  period: string;
  fields: CampaignDetailField[];
}

export interface MonthQuadrantPlan {
  index: string;
  month: string;
  quarterLabel: string;
  focusTitle: string;
  campaigns: CampaignCardItem[];
}

export const q1CampaignsSchedule: MonthQuadrantPlan[] = [
  {
    index: "01",
    month: "Janeiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Reabertura & Cannoli",
    campaigns: [
      {
        title: "#1 · Cozinha Nova, Mesma Alma",
        period: "06–20/01",
        fields: [
          { label: "Objetivo e oferta", value: "Reabertura e recompra da base" },
          { label: "Canal / segmentação", value: "Meta + WhatsApp para 2.500+ contatos" },
          { label: "Criativo", value: "Vídeo mostrando o novo espaço que temos e os novos equipamentos que a gente vai ter" }
        ]
      },
      {
        title: "#2 · Cannoli Bella Maria",
        period: "lançamento jan",
        fields: [
          { label: "Objetivo e oferta", value: "Kits de 2/4/8 das 12h às 18h" },
          { label: "Canal / segmentação", value: "Meta diurno; retirada e delivery" },
          { label: "Criativo", value: "Mostrando o produto novo, apresentando em diferentes ângulos e sabores (pelo menos 2 vídeos e 1 estático)" }
        ]
      }
    ]
  },
  {
    index: "02",
    month: "Fevereiro",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Fidelização & LTV",
    campaigns: [
      {
        title: "#3 · Noite VIP de Quarta",
        period: "mensal",
        fields: [
          { label: "Objetivo e oferta", value: "Fidelizar e fazer degustação para quem já compra com a gente (clientes com 5+ pedidos e maior LTV)" },
          { label: "Canal / segmentação", value: "WhatsApp/CRM" },
          { label: "Criativo", value: "Convite exclusivo para degustação e prévia da Pizza do Mês" }
        ]
      }
    ]
  },
  {
    index: "03",
    month: "Março",
    quarterLabel: "Q1 · 2027",
    focusTitle: "Mês Dela Maria & Páscoa",
    campaigns: [
      {
        title: "#4 · Mês Dela Maria (Ex-Bella Maria)",
        period: "01–31/03",
        fields: [
          { label: "Objetivo e oferta", value: "Homenagem ao mês da mulher: mulher não paga se estiver acompanhada de algum consumidor pagante" },
          { label: "Canal / segmentação", value: "Meta + WhatsApp" },
          { label: "Criativo", value: "Apresentação da marca Dela Maria e celebração no salão" }
        ]
      },
      {
        title: "#5 · Cannoli de Páscoa",
        period: "15–28/03",
        fields: [
          { label: "Objetivo e oferta", value: "Produto sazonal para presentear e degustar" },
          { label: "Canal / segmentação", value: "Meta" },
          { label: "Criativo", value: "Caixa dourada e kit presenteável de cannoli" }
        ]
      }
    ]
  },
  {
    index: "04",
    month: "Abril",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Dia da Sogra",
    campaigns: [
      {
        title: "#6 · Campanha Dia da Sogra",
        period: "20–28/04",
        fields: [
          {
            label: "Objetivo e oferta",
            value: "Traga a sogra para jantar e ela ganha uma pizza broto gratuita"
          },
          { label: "Canal / segmentação", value: "Meta + base WhatsApp" },
          { label: "Criativo", value: "Chamada divertida fazendo aquela média com a sogra" }
        ]
      }
    ]
  },
  {
    index: "05",
    month: "Maio",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Dia das Mães & Bitcoin Pizza Day",
    campaigns: [
      {
        title: "#7 · Dia das Mães",
        period: "01–09/05",
        fields: [
          { label: "Objetivo e oferta", value: "Almoço/jantar no salão com reserva de mesa pelo WhatsApp + kit cannoli para a mãe" },
          { label: "Canal / segmentação", value: "Meta + base" },
          { label: "Criativo", value: "Mãe e família à mesa com reserva garantida" },
          { label: "Verba", value: "R$ 1.000" }
        ]
      },
      {
        title: "#8 · Bitcoin Pizza Day",
        period: "18–22/05",
        fields: [
          {
            label: "Canal / segmentação",
            value: "Meta Ads (público tech e investidores) + WhatsApp/CRM"
          },
          {
            label: "Criativo",
            value: "Pagou em Bitcoin, levou outra gratuita (sabor específico); QR Code para pagamento no local (limitado a retirada ou salão)"
          },
          { label: "Verba", value: "R$ 1.000" }
        ]
      }
    ]
  },
  {
    index: "06",
    month: "Junho",
    quarterLabel: "Q2 · 2027",
    focusTitle: "Dia dos Namorados",
    campaigns: [
      {
        title: "#9 · Notte degli Innamorati (Dia dos Namorados)",
        period: "01–12/06",
        fields: [
          { label: "Objetivo e oferta", value: "Jantar de casal com vinho e reserva de mesa antecipada" },
          { label: "Canal / segmentação", value: "Meta casais 25–50 com segmentação para reserva de mesa" },
          { label: "Criativo", value: "Mesa a dois, vinho e clima romântico" },
          { label: "Verba", value: "R$ 700" }
        ]
      }
    ]
  }
];

export const campaignsPendingValidation =
  "Preços dos kits de cannoli; vinho/drink das ações; regiões e condomínios-alvo de Alphaville; creators selecionados; data da migração para a plataforma Brand.";

export const premisesAndRisksData = {
  eyebrow: "07 · Premissas & Riscos",
  title: "Lado Bella Maria & Lado V4",
  subtitle: "Premissas operacionais e riscos mapeados para sustentar a escala de Jan–Jun/2027.",
  clientSide: {
    title: "Lado Bella Maria",
    points: [
      "Pagamento do Meta estável.",
      "Forno limita a mídia nas sextas e sábados.",
      "Agilidade em gravar com o Léo.",
      "Acesso ao cardápio e CMV."
    ]
  },
  agencySide: {
    title: "Lado V4",
    points: [
      "Perder histórico de Pixel na migração para a Brand.",
      "Manter criativos sem IA e sem fundo escuro.",
      "Pausar anúncios rápido quando o forno lotar."
    ]
  }
};

export interface DeliveryRowItem {
  month: string;
  what: string;
  who: string;
  when: string;
}

export const deliveriesTableData = {
  eyebrow: "07 · Roadmap & Dependências — Jan–Jun/2027",
  title: "Roadmap de Entregas",
  subtitle: "Entregas planejadas, responsáveis e prazos alinhados ao plano de campanhas de janeiro a junho de 2027.",
  rows: [
    {
      month: "Janeiro",
      what: "Reabertura \"Cozinha Nova, Mesma Alma\" (vídeo novos equipamentos) + Lançamento Cannoli Bella Maria (2 vídeos e 1 estático)",
      who: "Rodrigo + Léo + V4",
      when: "06–20/01"
    },
    {
      month: "Fevereiro",
      what: "Noite VIP de Quarta (degustação de fidelização para clientes com 5+ pedidos e maior LTV) + captação de acervo",
      who: "Rodrigo + V4",
      when: "mensal"
    },
    {
      month: "Março",
      what: "Mês Dela Maria (ex-Bella Maria, promo mulher acompanhada não paga) + Lançamento Cannoli de Páscoa sazonal",
      who: "Rodrigo + V4",
      when: "01–31/03"
    },
    {
      month: "Abril",
      what: "Campanha Dia da Sogra (traga a sogra e ganhe pizza broto gratuita)",
      who: "Rodrigo + V4",
      when: "20–28/04"
    },
    {
      month: "Maio",
      what: "Dia das Mães (reservas via WhatsApp + kit cannoli) + Bitcoin Pizza Day (pagamento em BTC, pizza dobrada e QR Code no salão)",
      who: "Rodrigo + V4",
      when: "01–22/05"
    },
    {
      month: "Junho",
      what: "Notte degli Innamorati (Dia dos Namorados com segmentação para reserva de mesa) e fechamento do semestre",
      who: "todos",
      when: "01–30/06"
    }
  ] as DeliveryRowItem[]
};

export const closingData = {
  headline: "Muito obrigado!",
  subheadline: "Nos vemos em 2027 rumo ao faturamento acima de R$ 100 mil/mês perene e escala para R$ 120–130 mil/mês.",
  subtext:
    "Bella Maria Pizzaria × V4 Company · Retrospectiva 2026 & Planejamento 2027 (jan–jun)."
};

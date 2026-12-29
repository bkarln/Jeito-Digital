export type DiagnosticOption = {
  id: string
  label: string
  score: number
}

export type DiagnosticQuestion = {
  id: string
  area: 'presenca' | 'clareza' | 'contato' | 'rotina'
  prompt: string
  help: string
  options: DiagnosticOption[]
}

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: 'site',
    area: 'presenca',
    prompt: 'O negócio tem um site próprio?',
    help: 'Rede social ajuda, mas um endereço próprio ainda é o que muita gente procura.',
    options: [
      { id: 'nao', label: 'Não, só redes ou indicação', score: 0 },
      { id: 'antigo', label: 'Tem, mas está parado ou difícil de usar', score: 1 },
      { id: 'simples', label: 'Tem um site simples e atualizado', score: 2 },
      { id: 'completo', label: 'Tem site claro, no celular e com contato fácil', score: 3 }
    ]
  },
  {
    id: 'busca',
    area: 'presenca',
    prompt: 'Quem busca o nome do negócio ou o serviço na cidade encontra vocês?',
    help: 'Pense na busca do Google e no mapa, não só no Instagram.',
    options: [
      { id: 'nao', label: 'Quase nunca aparecemos', score: 0 },
      { id: 'asvezes', label: 'Às vezes, sem horário ou fotos certas', score: 1 },
      { id: 'nome', label: 'Pelo nome sim, pelo serviço nem sempre', score: 2 },
      { id: 'sim', label: 'Aparecemos com horário, fotos e caminho', score: 3 }
    ]
  },
  {
    id: 'oferta',
    area: 'clareza',
    prompt: 'Em um minuto, uma pessoa nova entende o que vocês fazem e para quem?',
    help: 'Se a resposta depende de uma conversa longa, a presença ainda está opaca.',
    options: [
      { id: 'nao', label: 'Não, precisa explicar tudo de novo', score: 0 },
      { id: 'parcial', label: 'Entende o ramo, mas não o diferencial', score: 1 },
      { id: 'quase', label: 'Entende o serviço, falta preço ou prazo', score: 2 },
      { id: 'sim', label: 'Entende serviço, público e próximo passo', score: 3 }
    ]
  },
  {
    id: 'visual',
    area: 'clareza',
    prompt: 'Site, redes e material impresso parecem do mesmo negócio?',
    help: 'Quando cada peça fala de um jeito, a confiança cai.',
    options: [
      { id: 'nao', label: 'Cada lugar tem uma cara', score: 0 },
      { id: 'pouco', label: 'Há um logo, mas o resto varia', score: 1 },
      { id: 'quase', label: 'A maior parte combina', score: 2 },
      { id: 'sim', label: 'Sim, a marca se reconhece de longe', score: 3 }
    ]
  },
  {
    id: 'contato',
    area: 'contato',
    prompt: 'Como um cliente novo pede orçamento ou horário hoje?',
    help: 'O melhor caminho é o que a equipe consegue responder sem perder recado.',
    options: [
      { id: 'espalhado', label: 'Cada pessoa manda por um canal diferente', score: 0 },
      { id: 'whats', label: 'Quase tudo cai no WhatsApp, sem filtro', score: 1 },
      { id: 'form', label: 'Há um formulário ou botão, mas pouco usado', score: 2 },
      { id: 'fluxo', label: 'O pedido chega com as informações certas', score: 3 }
    ]
  },
  {
    id: 'resposta',
    area: 'contato',
    prompt: 'Quanto tempo costuma levar para responder um contato novo?',
    help: 'Demora longa faz o cliente procurar a próxima opção da busca.',
    options: [
      { id: 'dias', label: 'Mais de um dia, ou se perde', score: 0 },
      { id: 'dia', label: 'No mesmo dia, quando dá', score: 1 },
      { id: 'horas', label: 'Em poucas horas no expediente', score: 2 },
      { id: 'rapido', label: 'Há um retorno combinado e cumprido', score: 3 }
    ]
  },
  {
    id: 'atualiza',
    area: 'rotina',
    prompt: 'Com que frequência preços, horários e fotos são atualizados?',
    help: 'Informação velha custa mais do que um site simples.',
    options: [
      { id: 'nunca', label: 'Quase nunca', score: 0 },
      { id: 'quando', label: 'Quando alguém reclama', score: 1 },
      { id: 'mes', label: 'Mais ou menos todo mês', score: 2 },
      { id: 'sempre', label: 'Sempre que algo muda de verdade', score: 3 }
    ]
  },
  {
    id: 'mede',
    area: 'rotina',
    prompt: 'Vocês sabem de onde vêm os contatos novos?',
    help: 'Sem esse mínimo, fica difícil decidir o que melhorar primeiro.',
    options: [
      { id: 'nao', label: 'Não acompanhamos', score: 0 },
      { id: 'achismo', label: 'Temos uma impressão, sem registro', score: 1 },
      { id: 'parte', label: 'Sabemos o canal principal', score: 2 },
      { id: 'sim', label: 'Registramos canal e tipo de pedido', score: 3 }
    ]
  }
]

export const areaLabels = {
  presenca: 'Presença',
  clareza: 'Clareza',
  contato: 'Contato',
  rotina: 'Rotina'
} as const

export type DiagnosticAnswers = Record<string, string>

export function scoreDiagnostic(answers: DiagnosticAnswers) {
  const areas = {
    presenca: 0,
    clareza: 0,
    contato: 0,
    rotina: 0
  }
  const areaMax = {
    presenca: 0,
    clareza: 0,
    contato: 0,
    rotina: 0
  }

  for (const question of diagnosticQuestions) {
    const option = question.options.find((item) => item.id === answers[question.id])
    areas[question.area] += option?.score ?? 0
    areaMax[question.area] += 3
  }

  const total = Object.values(areas).reduce((sum, value) => sum + value, 0)
  const max = diagnosticQuestions.length * 3
  const percent = Math.round((total / max) * 100)

  return { areas, areaMax, total, max, percent }
}

export function diagnosticBand(percent: number) {
  if (percent < 35) {
    return {
      title: 'Presença ainda espalhada',
      text: 'O negócio existe, mas quem chega de fora ainda precisa juntar pedaços. O primeiro passo é um endereço claro e um jeito único de pedir contato.'
    }
  }
  if (percent < 65) {
    return {
      title: 'Base feita, falta acabamento',
      text: 'Já há sinais de presença. O ganho agora está em deixar a oferta óbvia, alinhar a marca e encurtar o caminho até o pedido.'
    }
  }
  return {
    title: 'Presença consistente',
    text: 'O essencial está de pé. Vale cuidar da rotina, medir de onde vêm os contatos e melhorar o que já funciona.'
  }
}

export function recommendedServices(answers: DiagnosticAnswers) {
  const ids = new Set<string>()
  const site = answers.site
  const busca = answers.busca
  const visual = answers.visual
  const contato = answers.contato
  const atualiza = answers.atualiza

  if (site === 'nao' || site === 'antigo') ids.add('site')
  if (busca === 'nao' || busca === 'asvezes') ids.add('conteudo')
  if (visual === 'nao' || visual === 'pouco') ids.add('identidade')
  if (contato === 'espalhado' || contato === 'whats') ids.add('site')
  if (atualiza === 'nunca' || atualiza === 'quando') ids.add('cuidado')
  if (ids.size === 0) ids.add('cuidado')

  return [...ids]
}

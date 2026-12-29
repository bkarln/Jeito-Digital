export type CaseStudy = {
  slug: string
  name: string
  kind: 'site' | 'loja' | 'identidade' | 'conteudo'
  kindLabel: string
  city: string
  year: string
  summary: string
  challenge: string
  work: string
  result: string
  services: string[]
  accent: string
}

export const cases: CaseStudy[] = [
  {
    slug: 'padaria-aurora',
    name: 'Padaria Aurora',
    kind: 'site',
    kindLabel: 'Site',
    city: 'Campinas',
    year: '2025',
    summary: 'Cardápio do dia, encomendas de festa e o caminho até o balcão, tudo no celular.',
    challenge:
      'A padaria recebia pedidos por recado e o cardápio mudava no quadro da porta. Quem buscava “bolo de festa Campinas” não encontrava a casa.',
    work:
      'Site com cardápio da semana, página de encomendas e botão direto para o WhatsApp da produção. A ficha no Google passou a mostrar horário, fotos e o link do cardápio.',
    result:
      'As encomendas de fim de semana passaram a chegar com dois dias de antecedência, e a equipe deixou de repetir o cardápio por mensagem.',
    services: ['Site institucional', 'Conteúdo e presença local'],
    accent: '#C45C26'
  },
  {
    slug: 'clinica-horizonte',
    name: 'Clínica Horizonte',
    kind: 'conteudo',
    kindLabel: 'Presença local',
    city: 'Santos',
    year: '2025',
    summary: 'Especialidades, convênios e pedido de horário em uma página que a recepção consegue atualizar.',
    challenge:
      'O site antigo listava médicos que já não atendiam e escondia os convênios. Pacientes ligavam só para confirmar informação básica.',
    work:
      'Reescrevemos as páginas de especialidade, organizamos convênios e horários e ligamos o pedido de consulta a um formulário curto.',
    result:
      'A recepção passou a receber pedidos com especialidade e turno já preenchidos, e as ligações de “vocês atendem este convênio?” diminuíram.',
    services: ['Site institucional', 'Cuidado mensal'],
    accent: '#2F6F5E'
  },
  {
    slug: 'atelie-norte',
    name: 'Ateliê Norte',
    kind: 'loja',
    kindLabel: 'Loja',
    city: 'Belo Horizonte',
    year: '2024',
    summary: 'Peças únicas com ficha clara, reserva e retirada combinada no ateliê.',
    challenge:
      'As vendas aconteciam no Instagram. Cada peça pedia uma conversa longa, e o estoque se perdia entre directs e caderno.',
    work:
      'Loja enxuta com fotos grandes, medidas, prazo de produção e opção de reservar para retirada. A identidade acompanhou etiqueta, sacola e vitrine digital.',
    result:
      'Peças passaram a ser reservadas no mesmo dia da publicação, e o ateliê ganhou um registro simples do que já tinha sido vendido.',
    services: ['Loja online', 'Identidade visual'],
    accent: '#8C3A4A'
  },
  {
    slug: 'oficina-leme',
    name: 'Oficina Leme',
    kind: 'identidade',
    kindLabel: 'Identidade',
    city: 'Rio de Janeiro',
    year: '2024',
    summary: 'Marca de oficina de bairro, com placa, orçamento impresso e página de serviços.',
    challenge:
      'A oficina era conhecida na rua, mas o material impresso e o perfil online não pareciam da mesma casa. Orçamentos saíam em folha sem identificação.',
    work:
      'Nova marca, paleta e kit de orçamento. O site curto lista serviços, prazo médio e um pedido de avaliação com foto do problema.',
    result:
      'O orçamento passou a chegar com a marca da oficina, e clientes novos citam a página de serviços ao pedir o primeiro horário.',
    services: ['Identidade visual', 'Site institucional'],
    accent: '#1F4E79'
  }
]

export const caseKinds = [
  { id: 'todos', label: 'Todos' },
  { id: 'site', label: 'Site' },
  { id: 'loja', label: 'Loja' },
  { id: 'identidade', label: 'Identidade' },
  { id: 'conteudo', label: 'Presença local' }
] as const

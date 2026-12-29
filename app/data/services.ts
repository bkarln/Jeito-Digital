export type Service = {
  id: string
  name: string
  summary: string
  details: string
  includes: string[]
  from: number
  weeks: string
}

export const services: Service[] = [
  {
    id: 'site',
    name: 'Site institucional',
    summary: 'Páginas claras para o negócio ser encontrado, entendido e procurado.',
    details:
      'Estrutura, texto e visual pensados para quem chega pelo celular. O site apresenta o que você faz, onde atende e como falar com você.',
    includes: ['Até 6 páginas', 'Versão para celular', 'Formulário de contato', 'Textos revisados'],
    from: 4200,
    weeks: '3 a 5 semanas'
  },
  {
    id: 'loja',
    name: 'Loja online',
    summary: 'Catálogo, pedido e pagamento organizados para vender sem improviso.',
    details:
      'Montamos a vitrine, as fichas de produto e o fluxo de pedido. A loja conversa com o jeito que você já atende no WhatsApp.',
    includes: ['Catálogo inicial', 'Carrinho e checkout', 'Frete e retirada', 'Treinamento de uso'],
    from: 7800,
    weeks: '5 a 8 semanas'
  },
  {
    id: 'identidade',
    name: 'Identidade visual',
    summary: 'Marca, cores e peças para o negócio parecer o mesmo em todo lugar.',
    details:
      'Definimos o jeito visual da marca e entregamos o kit que o dia a dia pede: cartão, redes, fachada digital e arquivos prontos.',
    includes: ['Marca e paleta', 'Tipografia', 'Kit para redes', 'Manual curto de uso'],
    from: 3100,
    weeks: '2 a 4 semanas'
  },
  {
    id: 'conteudo',
    name: 'Conteúdo e presença local',
    summary: 'Textos, fotos orientadas e ficha no Google para o bairro te achar.',
    details:
      'Cuidamos do que aparece na busca e nas redes: descrição do negócio, páginas de serviço e um ritmo de publicação possível de manter.',
    includes: ['Ficha no Google', 'Textos das páginas', 'Calendário de 30 dias', 'Orientação de fotos'],
    from: 2400,
    weeks: '2 a 3 semanas'
  },
  {
    id: 'cuidado',
    name: 'Cuidado mensal',
    summary: 'Atualizações, pequenos ajustes e um olhar contínuo no site.',
    details:
      'Depois do lançamento, o site continua vivo. Cuidamos de conteúdo, correções e melhorias combinadas a cada mês.',
    includes: ['Até 4 ajustes no mês', 'Backup e atualizações', 'Relatório simples', 'Canal direto'],
    from: 690,
    weeks: 'contrato mensal'
  }
]

export function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
}

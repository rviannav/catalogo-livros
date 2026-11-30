const kindle = (id) => [`Kindle · Amazon`, `https://www.amazon.com.br/dp/${id}`];
const play = (id) => [`E-book · Google Play`, `https://play.google.com/store/books/details?id=${id}`];

export const books = [
  { slug: 'como-investir-em-imoveis-usando-ia', title: 'Como Investir em Imóveis Usando IA', category: 'Inteligência artificial', summary: 'Como usar inteligência artificial para analisar oportunidades, comparar informações e avaliar riscos no mercado imobiliário.', links: [['Kindle · Amazon', 'https://www.amazon.com/dp/B0H2SX5SKN?th=1']] },
  { slug: 'ia-nao-ha-caminho-de-volta', title: 'IA — Não Há Caminho de Volta', category: 'Inteligência artificial', summary: 'Um guia para famílias, educadores e profissionais sobre a inteligência artificial, as mudanças no trabalho e o uso responsável da tecnologia.', links: [kindle('B0HLYC431B'), play('swsWEgAAQBAJ')] },
  { slug: 'anti-leis-da-lideranca-operacional', title: 'As Anti-Leis da Liderança Operacional', category: 'Gestão e liderança', summary: 'Uma análise de hábitos de liderança que comprometem a estabilidade das operações e do papel da disciplina na sua reconstrução.', links: [
    ['Português · Eduzz', 'https://chk.eduzz.com/b4l4g2f7'],
    ['Español · Eduzz', 'https://chk.eduzz.com/hdpkod45'],
    ['English · Eduzz', 'https://chk.eduzz.com/wyfxw7rf'],
    kindle('B0FRN8TWP7'),
    play('xMnOEQAAQBAJ'),
  ] },
  { slug: 'o-pai', title: 'O Pai: A Presença que Faz Falta', category: 'Família e sociedade', summary: 'Histórias e reflexões sobre paternidade, presença e a construção de vínculos entre pais e filhos.', links: [play('kpwQEgAgEBAJ')] },
  { slug: 'alem-do-tempo', title: 'Além do Tempo: A Nova Ciência da Longevidade', category: 'Ciência e saúde', summary: 'Uma introdução à ciência da longevidade, à diferença entre idade biológica e cronológica e ao que a pesquisa permite afirmar sobre envelhecimento.', links: [play('2fcOEgAAQBAJ')] },
  { slug: 'estrutura-da-maturidade-operacional', title: 'Estrutura da Maturidade Operacional', category: 'Gestão e liderança', summary: 'Disciplina operacional, estabilidade e produtividade sustentável no contexto dos terminais de contêineres.', links: [kindle('B0GTVPZN3N')] },
  { slug: 'execucao-sem-sentimento-de-dono', title: 'Execução sem Sentimento de Dono', category: 'Gestão e liderança', summary: 'Uma reflexão sobre a responsabilidade pela execução do trabalho e o papel das rotinas, dos padrões e das decisões de gestão.', links: [kindle('B0GX32SMNK')] },
  { slug: 'ganhe-dinheiro-com-ia', title: 'Ganhe Dinheiro com IA', category: 'Inteligência artificial', summary: 'Um guia sobre aplicações da inteligência artificial no desenvolvimento de serviços, produtos e projetos.', links: [play('MCIXEgAAQBAJ')] },
  { slug: 'chatgpt-na-pratica', title: 'ChatGPT na Prática', category: 'Inteligência artificial', summary: 'Da primeira conversa com o ChatGPT ao trabalho com Codex. O guia aborda instruções, revisão de respostas, exemplos e uso responsável da IA.', links: [['E-book em espanhol · Google Play', 'https://play.google.com/store/books/details?id=y1khEgAAQBAJ']] },
  { slug: 'a-ordem-pelas-armas', title: 'A Ordem pelas Armas', category: 'Família e sociedade', summary: 'Um estudo sobre Caxias, o golpe contra Dom Pedro II e episódios de repressão militar na história do Brasil.', links: [play('BtMOEgAAQBAJ')] },
  { slug: 'o-caderno-que-mudou-tudo', title: 'O Caderno que Mudou Tudo', author: 'Ana Julia Atilio Vasques', category: 'Literatura', summary: 'Uma história ilustrada sobre a coragem de aprender e a descoberta do que um caderno pode tornar possível.', links: [kindle('B0DYF438L7')] },
  { slug: 'o-alienista', title: 'O Alienista — Edição comentada', author: 'Machado de Assis', category: 'Literatura', summary: 'O texto integral de Machado de Assis, acompanhado de introdução, 52 notas de leitura e perguntas para discussão.', links: [['EPUB · Gumroad', 'https://rvianna.gumroad.com/l/rvozjz']] },
];

export const navigation = [
  ['Home', '/index.html'],
  ['O Instituto', '/instituto.html'],
  ['Projetos', '/projetos.html'],
  ['Galeria', '/galeria.html'],
  ['Captação de recursos', '/captacao.html'],
  ['Transparência', '/transparencia.html'],
  ['Editais', '/editais.html'],
  ['Artigos', '/artigos.html'],
  ['Contato', '/contato.html'],
] as const;

export const email = 'contato@institutoivem.com.br';
export const enrollment = 'https://ivem.plataformaintegra.com.br';

export const photo = (_id?: number, _width = 1200) => '/img/destaques/quem-somos.webp';

export const projects = [
  {
    id: 'esporte-que-transforma',
    name: 'Esporte que Transforma',
    image: '/img/destaques/projeto-transforma.webp',
    category: 'ESPORTE & CIDADANIA',
    text: 'Núcleos gratuitos de recreação esportiva, corrida, futsal e futebol integrando crianças, jovens e famílias em todo o Rio de Janeiro.',
  },
  {
    id: 'mulheres-em-movimento',
    name: 'Mulheres em Movimento',
    image: '/img/destaques/projeto-mulheres.webp',
    category: 'SAÚDE & COMUNIDADE',
    text: 'Aulas coletivas de ginástica, dança, caminhada orientada e funcional para mulheres, promovendo saúde e fortalecimento comunitário.',
  },
  {
    id: 'vida-ativa',
    name: 'Vida Ativa 60+',
    image: '/img/destaques/projeto-vida-ativa.webp',
    category: 'MOVIMENTO & BEM-ESTAR',
    text: 'Programa dedicado ao público 60+, com atividades adaptadas ao ar livre, autonomia motora, convivência e qualidade de vida.',
  },
];

export const executionHighlights = [
  {
    src: '/img/destaques/hero-largada.webp',
    tag: 'LARGADA OFICIAL',
    title: 'Pórtico de largada em movimento',
    span: 'md:col-span-2 md:row-span-2',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    src: '/img/destaques/artigo-confirmados.webp',
    tag: 'AQUECIMENTO COLETIVO',
    title: 'Centenas de participantes reunidos na concentração',
    span: '',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/img/destaques/instituto-medalhas.webp',
    tag: 'RECONHECIMENTO',
    title: 'Medalhas oficiais entregues a todos os concluintes',
    span: '',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/img/destaques/artigo-cidadania.webp',
    tag: 'INTEGRAÇÃO SOCIAL',
    title: 'Sorrisos, acolhimento e saúde em comunidade',
    span: '',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/img/destaques/instituto-painel.webp',
    tag: 'MEMÓRIA VIVA',
    title: 'Painel oficial Eu Fui — Instituto Viver em Movimento',
    span: 'md:col-span-2',
    aspect: 'aspect-[16/9]',
  },
];

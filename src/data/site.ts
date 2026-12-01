export const navigation = [
  ['Home', '/index.html'],
  ['O Instituto', '/instituto.html'],
  ['Projetos', '/projetos.html'],
  ['Galeria', '/galeria.html'],
  ['Captação', '/captacao.html'],
  ['Transparência', '/transparencia.html'],
  ['Editais', '/editais.html'],
  ['Artigos', '/artigos.html'],
  ['Ouvidoria', '/ouvidoria.html'],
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
    category: 'ESPORTE E CIDADANIA',
    text: 'Núcleos gratuitos de recreação esportiva, corrida, futsal e futebol integrando crianças, jovens e famílias em todo o estado do Rio de Janeiro.',
  },
  {
    id: 'mulheres-em-movimento',
    name: 'Mulheres em Movimento',
    image: '/img/destaques/projeto-mulheres.webp',
    category: 'SAÚDE E COMUNIDADE',
    text: 'Aulas coletivas de ginástica, dança, caminhada orientada e funcional para mulheres, promovendo saúde e convivência comunitária.',
  },
  {
    id: 'vida-ativa',
    name: 'Vida Ativa 60+',
    image: '/img/destaques/projeto-vida-ativa.webp',
    category: 'SAÚDE E LONGEVIDADE',
    text: 'Programa dedicado ao público 60+, com atividades adaptadas ao ar livre, autonomia motora, convivência e qualidade de vida.',
  },
];

export const executionHighlights = [
  {
    src: '/img/destaques/hero-largada.webp',
    tag: 'LARGADA OFICIAL',
    title: 'Pórtico de largada da Corrida e Caminhada Rio Sem Parar',
  },
  {
    src: '/img/destaques/artigo-confirmados.webp',
    tag: 'CONCENTRAÇÃO',
    title: 'Aquecimento coletivo com os inscritos na Praça Ferreira Souto',
  },
  {
    src: '/img/destaques/instituto-medalhas.webp',
    tag: 'RECONHECIMENTO',
    title: 'Medalhas oficiais entregues a todos os participantes',
  },
  {
    src: '/img/destaques/instituto-painel.webp',
    tag: 'PAINEL OFICIAL',
    title: 'Participantes reunidos no painel do Instituto Viver em Movimento',
  },
];

# IVEM — Instituto Viver em Movimento

O regulamento das campanhas está em `/regulamento-campanhas.html`, acessível pelo botão “Ler regulamento” na transparência. O conteúdo está separado em `src/data/regulation.json`, com as 16 cláusulas e duas subseções do PDF fornecido. O texto foi comparado integralmente com a extração do PDF, desconsiderando apenas espaços e quebras de linha. Os campos “INSIRA AQUI” do documento permanecem pendentes de preenchimento.

Site local em React, TypeScript, Vite e Tailwind CSS. A identidade usa vermelho, títulos condensados em itálico e curvas inspiradas em pistas esportivas. Os textos e indicadores vieram dos arquivos fornecidos e poderão ser revisados.

## Executar

Requisito: Node.js 22.15 ou superior e npm.

```sh
npm install
npm run dev
```

Acesse o endereço exibido pelo Vite (normalmente http://127.0.0.1:5173).

```sh
npm run build
npm run preview
npm run test:e2e
npm run format
```

O build verifica os tipos e gera `dist/`. Os testes usam o Microsoft Edge instalado e iniciam o servidor automaticamente. Não há backend local nem credenciais no navegador.

## Organização

- `src/components`: cabeçalho, rodapé, carrossel e elementos compartilhados.
- `src/pages`: páginas públicas; cada arquivo trata uma área do site.
- `src/data/content/`: textos e metadados separados em um JSON por pagina; `index.ts` agrupa os dados para consulta dos metadados.
- `src/data/site.ts`: navegação, matrícula, contato e destaques de projetos.
- `src/pages/Documents.tsx`: catálogo de documentos e estado da integração de editais.
- `src/styles.css`: cores, tipografia e estilos compartilhados; layouts usam Tailwind.
- `public/img`: somente recursos públicos reutilizáveis. Nenhum PHP, banco ou código legado foi copiado.
- `tests/site.spec.ts`: navegação, responsividade, interações e documentos.

## Rotas preservadas

| Endereço                   | Conteúdo                                                                                  |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| `/`, `/index.html`         | Home: carrossel com 3 destaques, apresentação, indicadores, projetos e parceiros          |
| `/instituto.html`          | Quem somos, missão, visão e valores                                                       |
| `/projetos.html`           | Três projetos; âncoras `#esporte-que-transforma`, `#mulheres-em-movimento`, `#vida-ativa` |
| `/galeria.html`            | Seis imagens com ampliação, navegação e fechamento por Escape                             |
| `/captacao.html`           | Motivos, formas de apoiar, etapas da parceria e contato                                   |
| `/transparencia.html`      | Documentos públicos e pendências de publicação                                            |
| `/editais.php`, `/editais` | Área de editais; parâmetro `?pg=N` reconhecido                                            |
| `/contato.html`            | Formulário que abre o cliente de e-mail                                                   |
| `/cadastrese.html`         | Matrícula externa e indicação de fornecedor indisponível                                  |

O menu mantém as oito opções originais e o acesso Cadastre-se. O `.htaccess` antigo redirecionava GET de `.php` para o caminho sem extensão e fazia a resolução interna inversa. Localmente, os dois caminhos de editais são aceitos sem impor redirecionamento. Os links de matrícula usam o destino original `https://institutoivem.com.br/sistema/aluno/cadastro.php`.

## Downloads e integrações

Os cinco links funcionais da transparência continuam nos mesmos caminhos `/img/`, com quatro arquivos distintos (dois cartões apontavam para o mesmo PDF). Foram preservados também os demais recursos públicos da pasta `img`. Publicação no Diário Oficial e Termo de Fomento estavam com `href="#"`; agora aparecem como documentos ainda não disponibilizados.

Editais dependiam de PHP/cURL e API autenticada no servidor, com paginação e documentos em `/sistema/uploads/contratos/editais/{id}/`. Esta versão não consulta essa API e não afirma que não existem editais. Para integrar, será necessário um serviço no servidor, guardando autenticação fora do frontend, validando os dados e tratando erros. O link de consulta externa mantém o parâmetro de página. Não foram migradas telas administrativas de `/sistema`.

O formulário não envia mensagens nem armazena dados: monta um `mailto:` codificado, e o usuário conclui o envio no cliente de e-mail. A matrícula permanece externa. O fornecedor está indisponível conforme orientação recebida.

Fotos continuam sendo URLs do Pexels presentes no site anterior; sua exibição depende de conexão. A tipografia Barlow Condensed e DM Sans é carregada pelo Google Fonts, com fontes de sistema como alternativa. Nenhuma fonte foi extraída do legado. Os nomes e descrições das imagens originais precisam de revisão editorial quando as fotos forem substituídas.

## Validação e publicação futura

O Vite fornece fallback local para URLs `.html`, `.php` e sem extensão, permitindo acesso direto e atualização. Testes cobrem larguras de 390, 768 e 1440 pixels, ausência de erros JavaScript, menu, carrossel, galeria por teclado, âncoras, links dos arquivos e matrícula. O carrossel inicia parado e permite reprodução manual; a galeria usa diálogo nativo com foco contido e retorno ao botão de origem.

Esta entrega é apenas local. Antes de publicar, configure o servidor para servir arquivos reais primeiro e encaminhar as rotas públicas ao `index.html`, sem interceptar `/img`, APIs ou `/sistema`. Em hospedagem PHP, `/editais.php` exige regra explícita para não ser interpretado como um arquivo PHP inexistente. Não reutilize automaticamente o `.htaccess` antigo.

Os títulos e descrições são atualizados por rota no navegador. O HTML inicial é uma SPA: pré-renderização/SSR, metadados sociais por URL, canonical e sitemap devem ser definidos para o domínio final antes de uma publicação orientada a SEO. Hospedagem não foi configurada nesta etapa.

O site público `ivem.com.br` retornou erro 502 na consulta desta sessão; o levantamento foi baseado nos arquivos locais fornecidos. Conteúdos de notícias e redes sociais não aparecem nessas páginas, portanto não foram inventados.

Na revisão visual, as fotos externas 935785 (banner) e 4496093 (galeria) não carregaram. O banner usa outra imagem do material como alternativa; a galeria mantém a posição e informa a indisponibilidade caso a imagem falhe.

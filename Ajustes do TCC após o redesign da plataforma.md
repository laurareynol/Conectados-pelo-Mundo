# Ajustes do TCC após o redesign da plataforma

Nov 29, 2026 · @Produtos

A plataforma mudou em identidade visual, navegação, comunidade e dados. O TCC precisa refletir essas mudanças em cinco frentes, e a mais urgente é a troca das ilustrações abstratas por fotos reais, que hoje contradiz a Seção 5.1. Os prints do site no PDF atual não valem mais e devem ser refeitos.

## Decisão principal: fotos reais no lugar das ilustrações

O TCC diz que "ilustrações abstratas substituem fotos clichê de praia" (p. 29, Seção 5.1), repete isso no Quadro 2 (p. 20) e afirma que "a ausência de fotos de praia segue a diretriz" (p. 34). A plataforma agora usa fotos reais de banco de imagens (Unsplash, licença livre) nos 16 destinos, nos 9 tópicos de moradia, na página inicial e nos perfis fictícios. As ilustrações abstratas foram removidas. O manual de marca novo também mantém a frase antiga na p. 03 ("Imagens: ilustrações abstratas e o mascote").

Texto sugerido para a 5.1 (e equivalente no Quadro 2 e na p. 34):

> As imagens são fotografias de banco de imagens com licença livre, de cidades brasileiras e estrangeiras e de ambientes de trabalho, e evitam praia e lazer idealizado. Cada foto traz crédito e aparece junto de dados de custo e infraestrutura. A mascote Nana complementa as fotos nos momentos de orientação.

A mesma frase deve ser ajustada na p. 03 do manual de marca, para que TCC, manual e plataforma digam a mesma coisa.

## Identidade visual (Seção 5.1 e Quadro 2)

A 5.1 descreve só cores, tipografia, ilustrações e tom de voz. Faltam o símbolo, a mascote e os recursos de movimento, que hoje são centrais na interface.

- **Símbolo:** um gato enrolado em volta do globo, com a América do Sul visível. O gato representa quem viaja trabalhando, e o globo, os destinos no Brasil e fora dele (manual, p. 05). Usado no cabeçalho, no rodapé e no ícone do navegador.
- **Mascote Nana:** seis poses de uso fixo (acenando, apontando, comemorando, dúvida, alerta e atendimento), inspirada no narrador de *Relatos de um gato viajante*. Na plataforma, a Nana aponta o próximo passo no painel e no planejador, comemora a tarefa concluída, recebe quem entra na Comunidade e alerta sobre golpes em Trabalho e Segurança.
- **Movimento:** a Nana é animada por partes (cauda e braços), e as telas têm transições curtas. Tudo respeita a preferência do sistema por menos movimento (`prefers-reduced-motion`), o que vale citar como decisão de acessibilidade.
- **Capas animadas da Comunidade:** cada um dos 8 tópicos tem um GIF do GIPHY como capa, a maioria com gatos, ligando os tópicos à mascote. Para quem desativa animações, aparece o quadro parado.
- **Cores:** as três da marca (petróleo #0E5E63, terracota #BE5436, azul #3858A5) seguem iguais. Vale nomear os neutros no guia de estilo (Etapa 11, p. 49): Areia #FAF6F1 (fundo), Linho #EFE8DE (superfície) e Tinta #163A3D (texto).

Texto sugerido para acrescentar à 5.1:

> A identidade inclui o símbolo de um gato que abraça o globo, com a América do Sul em destaque, e a mascote Nana, com seis poses de uso fixo (boas-vindas, próximo passo, conquista, dúvida, alerta e atendimento). A mascote reforça o tom acolhedor e sinaliza o tipo de mensagem de cada tela; suas animações respeitam a preferência do sistema por menos movimento.

## Navegação e fluxo (5.3, Quadro 6, Figura 1 e roteiro de testes)

A plataforma agora tem dois momentos de navegação e uma entrada de demonstração. O TCC descreve só o caminho cadastro → painel, "sem autenticação real" (Quadro 6, p. 31).

| Momento | Menu | Ações |
| --- | --- | --- |
| Visitante | Como funciona, Planejar, Trabalho, Moradia, Comunidade, Segurança | Entrar e Criar conta |
| Pessoa com conta | Meu painel, Planejar, Trabalho, Moradia, Comunidade, Segurança | Menu do avatar (perfil, salvos, conversas, sair) e barra inferior no celular |

O que acessa cada um:

- **Aberto a todos:** página inicial, planejador, vagas e guia de contratação, destinos, comunidade e tópicos, segurança, salvos, termos e privacidade.
- **Pede conta:** painel, perfil e conversas. Sem conta, a pessoa vê um convite para entrar ou se cadastrar e links para as partes abertas.
- **Entrar (/entrar):** pede e-mail e senha, mas é demonstração: nada é enviado e a senha não é guardada. Sem conta no navegador, oferece criar conta ou usar um perfil de demonstração.

Ajustes no TCC:

1. **Seção 5.3:** acrescentar o parágrafo sugerido abaixo.
2. **Quadro 6 (p. 31):** criar a linha "Entrar (/entrar)" e incluir "Tópicos da Comunidade (/comunidade/\[tópico\])".
3. **Figura 1 (mapa do site, p. 29–30):** refazer com os dois momentos, /entrar e os tópicos.
4. **p. 47:** onde diz que "o painel e os quatro pilares ficam em uma barra de navegação inferior", acrescentar "para quem tem conta"; o visitante usa o menu de tela cheia.
5. **Roteiro de testes (Cap. 6, p. 48):** a tarefa T7 (tradução em uma conversa) agora exige conta. Indicar que T7 acontece depois de T2 (cadastro) ou que a sessão começa com um perfil de demonstração.

Texto sugerido para a 5.3:

> A navegação tem dois estados. O visitante conhece a proposta e acessa Planejar, Trabalho, Moradia, Comunidade e Segurança sem cadastro. Quem cria conta vê também o painel, o perfil e as conversas. A entrada (/entrar) é de demonstração: os dados ficam no navegador e não há autenticação real.

## Escopo, público e cadastro

Dois pontos já foram alinhados na plataforma ao que o TCC diz, e dois pedem ajuste no texto.

Já alinhados (nenhuma mudança no TCC, só conferir):

- **Personas como usuários:** os perfis fictícios Camila Ferreira (28 anos, profissional remota de marketing em São Paulo, planejando a primeira viagem pelo Brasil) e Rafael Nunes (31 anos, fisioterapeuta em Recife, em transição para o atendimento on-line) seguem a Seção 4.5. Isso reforça o exemplo da p. 36 ("o perfil da persona Camila").
- **Recorte nacional:** são 16 destinos, 9 no Brasil (Florianópolis, Alto Paraíso de Goiás, Salvador, Belo Horizonte, Recife, Rio de Janeiro, Curitiba, Porto Alegre e Fortaleza), listados primeiro sob "Comece pelo Brasil", e 7 no exterior como próximo passo. Isso atende a "ênfase inicial em deslocamentos nacionais" (p. 12) e ao achado A5. Vale citar os números no texto.

Pedem ajuste no TCC:

- **Quarta opção de momento no cadastro:** a p. 35 diz que as opções "correspondem aos públicos da Seção 1.3" e lista três. A plataforma tem uma quarta, "Ainda estou explorando". Texto sugerido: *"e uma quarta opção, 'Ainda estou explorando', para quem ainda avalia se o trabalho remoto faz sentido, sem correspondência direta com os grupos entrevistados"*.
- **Preocupações do cadastro:** a p. 35 diz que elas "reproduzem os oito componentes". A plataforma oferece 11 mais "Outro". Texto sugerido: *"partem dos oito componentes, com trabalho e renda e comunidade e idioma separados, e incluem o bem-estar"*.

## Comunidade e funcionalidades novas

A Comunidade passou a ser organizada por tópicos, e a categoria deixou de ser um filtro. A p. 44 diz "filtrar por categoria, idioma e destino".

Os 8 tópicos, cada um com página própria, capa animada, descrição, combinados e botão para publicar ali:

- Primeira viagem
- Trabalho remoto
- Moradia e coliving
- Destinos
- Vistos e documentos
- Dinheiro e câmbio
- Segurança
- Bem-estar e rotina

Texto sugerido para a p. 44: *"A categoria é escolhida pelos oito tópicos, cada um com página, capa e combinados próprios; as discussões recentes podem ser filtradas por tipo, idioma e destino."* Os combinados por tópico respondem à falta de curadoria e de regras nos grupos de Facebook apontada na análise de similares, e vale dizer isso. O tópico Bem-estar indica o CVV (188) para situações de crise.

Outros recursos que existem e o TCC não cita (uma linha cada basta):

- **Próximo passo guiado:** no painel e no planejador, a Nana aponta a próxima tarefa pendente; ao concluir, ela comemora.
- **Perfis de pessoas (/pessoas/\[id\])** com o selo "Conversa com iniciantes", que reforça o R8.
- **Exportar e apagar dados locais**, preferências de privacidade e foto de perfil, ligados à LGPD.
- **Termos de uso e política de privacidade** de demonstração.
- **Aviso "Vaga que cobra taxa é golpe"** com a Nana em alerta, na página de vagas, como na aplicação do manual (p. 13).

O índice "Percepção de segurança" por destino foi removido, porque atribuía uma nota inventada a cidades reais. Se o TCC chegou a citá-lo em algum print, a nova versão não deve mostrá-lo.

## Ética e transparência

A plataforma usa rostos reais em perfis inventados e carrega mídia de serviços externos. O TCC precisa declarar as duas coisas (Seção 5.2, p. 32–33).

- **Retratos em perfis fictícios:** os 8 perfis e os depoimentos da página inicial usam retratos do Unsplash, com o rótulo de demonstração. Texto sugerido: *"Retratos de banco de imagens com licença livre ilustram perfis fictícios e não representam as pessoas descritas."*
- **Serviços externos:** fotos vêm do Unsplash e animações do GIPHY, que podem registrar o acesso como qualquer site. A política de privacidade da plataforma já diz isso. Texto sugerido para a 5.2: *"Imagens e animações são carregadas de serviços externos (Unsplash e GIPHY); nenhum dado digitado pela pessoa é enviado a eles."*
- **Licença dos GIFs:** antes da entrega, conferir se os termos do GIPHY permitem o uso em trabalho acadêmico publicado. Se houver dúvida, os prints do TCC podem mostrar os tópicos com o quadro parado e o crédito "via GIPHY".
- **Dados de demonstração:** continuam sinalizados em faixa, avisos e selos. A frase atual da p. 29 segue válida.

## Números para conferir no texto

A maior parte dos números do TCC bate com a plataforma; três divergem e cinco podem ser acrescentados.

| Item | TCC | Plataforma | O que fazer |
| --- | --- | --- | --- |
| Opções de momento no cadastro | 3 (p. 35) | 4 | Ajustar (ver Escopo) |
| Preocupações no cadastro | 8 componentes (p. 35) | 11 + Outro | Ajustar (ver Escopo) |
| Filtros da Comunidade | categoria, idioma, destino (p. 44) | tipo, idioma, destino + 8 tópicos | Ajustar (ver Comunidade) |
| Destinos | não informado | 16 (9 no Brasil, 7 fora) | Acrescentar |
| Vagas | não informado | 16 (11 com selo de fonte verificada) | Acrescentar |
| Tópicos da Comunidade | não informado | 8 | Acrescentar |
| Perfis fictícios e publicações | não informado | 8 perfis, 15 publicações | Acrescentar |
| Poses da mascote | não citado | 6 | Acrescentar |
| Tarefas do planejador | 12 (p. 31, 37) | 12 | OK |
| Etapas do cadastro | 7 (p. 19, 29, 35) | 7 | OK |
| Idiomas | pt, en, es (p. 29) | pt, en, es | OK |
| Formas de contratação no guia | 5 (p. 27, 41) | 5 | OK |
| Perguntas da checagem de viabilidade | 5 (p. 40) | 5 | OK |
| Filtros de vagas | 7 (p. 39) | 7 + palavra-chave | OK |
| Fontes | 2 (p. 29) | Plus Jakarta Sans e Inter | OK |

## Problemas internos do documento

Independentes da plataforma, estes pontos precisam de correção antes da entrega.

- **Sumário com páginas erradas:** a Introdução aparece na 11 e está na 12; o Cap. 6 aparece na 32 e está na 47; o Cap. 7 aparece na 33 e está na 49. Atualizar o sumário automático no fim.
- **Textos provisórios:** "Colocar agradecimentos" (p. 4), epígrafe "Frase de referência (caso queira)" (p. 5), "Inserir Termo de autorização" (p. 8) e "Figura 1: XXXXXXXXX" na lista de figuras (p. 9).
- **Método de coleta:** o resumo (p. 6) fala em "perguntas abertas", o Quadro 1 (p. 17) em "entrevistas semiestruturadas" e a p. 20 em "equivale a um questionário aberto". Escolher um termo e usar em todo o texto.
- **Citação de Brooke:** o texto diz 1996 (p. 48) e as referências dizem 1995 (p. 50).
- **Frases quebradas na p. 48:** "essas que já trabalham…" e "voluntária. em protocolo de pensamento em voz alta".
- **Prints do site:** refazer todas as figuras com telas da versão atual (marca nova, Nana, menu em dois momentos, tópicos da Comunidade e fotos reais).

## Checklist de revisão por seção

- [ ] p. 03 do manual de marca: trocar "ilustrações abstratas" por fotos reais
- [ ] Quadro 2 (p. 20): imagens e identidade (fotos, símbolo, Nana)
- [ ] Seção 5.1 (p. 29): fotos reais, símbolo com a América do Sul, Nana e GIFs
- [ ] Seção 5.2 (p. 32–33): retratos em perfis fictícios e serviços externos
- [ ] Seção 5.3 e Quadro 6 (p. 31): dois momentos de navegação e /entrar
- [ ] Figura 1 (p. 29–30): refazer o mapa do site
- [ ] p. 34: retirar "ausência de fotos de praia segue a diretriz"
- [ ] p. 35: quarta opção de momento e preocupações do cadastro
- [ ] p. 44: tópicos da Comunidade no lugar do filtro por categoria
- [ ] p. 47: barra inferior só para quem tem conta
- [ ] Cap. 6, p. 48: T7 depois do cadastro ou com perfil de demonstração
- [ ] Etapa 11 (p. 49): nomear Areia, Linho e Tinta no guia de estilo
- [ ] Acrescentar números: 16 destinos (9 no Brasil), 16 vagas, 8 tópicos, 6 poses
- [ ] Refazer todos os prints com a versão atual
- [ ] Sumário, textos provisórios, citação de Brooke e frases da p. 48

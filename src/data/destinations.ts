import type { Destination } from "./types";

/**
 * DESTINOS DE DEMONSTRAÇÃO — custos, índice de conectividade,
 * coworkings e comentários são ilustrativos e fictícios.
 * Confirme sempre em fontes atualizadas antes de qualquer decisão.
 * Valores em reais (BRL). Destinos nacionais vêm primeiro (recorte do TCC, achado A5).
 */
const day = 86400000;
const ago = (d: number) => new Date(Date.UTC(2026, 10, 9) - d * day).toISOString();

export const destinations: Destination[] = [
  {
    id: "florianopolis",
    city: { pt: "Florianópolis" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 5000, max: 8200 },
    connectivity: 82,
    housing: ["longStay", "apartment", "workExchange"],
    palette: ["#1E6F8A", "#A7D3D4", "#F6EFE3"],
    coworkings: [
      { name: "Ilha Coletiva (exemplo)", note: { pt: "Comunidade de tecnologia ativa", en: "Active tech community", es: "Comunidad tecnológica activa" } },
      { name: "Lagoa Hub (exemplo)", note: { pt: "Planos semanais", en: "Weekly plans", es: "Planes semanales" } },
    ],
    summary: {
      pt: "Uma forma de testar a rotina de trabalho remoto viajando sem sair do país: sem questões de visto, mesmo fuso e boa estrutura de coworkings.",
      en: "A way to test a traveling remote-work routine without leaving the country: no visa issues, same time zone and good coworking infrastructure.",
      es: "Una forma de probar la rutina de trabajo remoto viajando sin salir del país: sin cuestiones de visado, mismo huso y buena oferta de coworkings.",
    },
    highlights: [
      { pt: "Ótimo destino para uma primeira experiência", en: "A great destination for a first experience", es: "Excelente destino para una primera experiencia" },
      { pt: "Sem câmbio nem visto para brasileiros", en: "No currency exchange or visa for Brazilians", es: "Sin cambio de moneda ni visado para brasileños" },
    ],
    considerations: [
      { pt: "Preços sobem muito na alta temporada", en: "Prices rise sharply in high season", es: "Los precios suben mucho en temporada alta" },
      { pt: "Deslocamento entre bairros depende de carro ou ônibus", en: "Getting between neighborhoods depends on car or bus", es: "Moverse entre barrios depende de auto o bus" },
    ],
    comments: [
      { id: "fc1", authorId: "lucas", lang: "pt", createdAt: ago(12), text: "Fiz um mês aqui como teste antes de ir para fora. Ajudou a entender quanto eu gasto e como me organizo com a equipe." },
    ],
  },
  {
    id: "alto-paraiso",
    city: { pt: "Alto Paraíso de Goiás" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 3500, max: 5600 },
    connectivity: 58,
    housing: ["longStay", "workExchange", "temporary"],
    palette: ["#5B7F3A", "#E3B36A", "#F3EDE2"],
    coworkings: [
      { name: "Chapada Trabalho & Café (exemplo)", note: { pt: "Poucas mesas; reserve com antecedência", en: "Few desks; book ahead", es: "Pocas mesas; reserva con antelación" } },
    ],
    summary: {
      pt: "Cidade pequena na Chapada dos Veadeiros, perto de Brasília e Goiânia. Custo menor e contato com a natureza, mas a internet é o ponto de atenção: confirme a conexão da hospedagem antes de fechar.",
      en: "A small town in Chapada dos Veadeiros, close to Brasília and Goiânia. Lower costs and nature, but internet is the weak point: confirm your lodging's connection before booking.",
      es: "Ciudad pequeña en la Chapada dos Veadeiros, cerca de Brasilia y Goiânia. Costo menor y contacto con la naturaleza, pero internet es el punto débil: confirma la conexión del alojamiento antes de reservar.",
    },
    highlights: [
      { pt: "Viagem curta de ônibus ou carro a partir do Centro-Oeste", en: "Short bus or car trip from the Center-West", es: "Viaje corto en bus o auto desde el Centro-Oeste" },
      { pt: "Bom para testar uma rotina por poucas semanas", en: "Good for testing a routine for a few weeks", es: "Bueno para probar una rutina por pocas semanas" },
    ],
    considerations: [
      { pt: "Internet instável em algumas regiões; tenha um plano B (chip de outra operadora)", en: "Unstable internet in some areas; have a plan B (a SIM from another carrier)", es: "Internet inestable en algunas zonas; ten un plan B (chip de otro operador)" },
      { pt: "Pouca oferta de coworking e de atendimento de saúde especializado", en: "Few coworking spaces and limited specialized healthcare", es: "Poca oferta de coworking y de atención de salud especializada" },
      { pt: "Feriados e alta temporada lotam a cidade", en: "Holidays and high season fill the town", es: "Feriados y temporada alta llenan la ciudad" },
    ],
    comments: [
      { id: "apc1", authorId: "lucas", lang: "pt", createdAt: ago(8), text: "Fiquei duas semanas trabalhando daqui. A internet da pousada caiu em dia de chuva, então levei um chip extra e salvei duas reuniões." },
    ],
  },
  {
    id: "salvador",
    city: { pt: "Salvador" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 4000, max: 6800 },
    connectivity: 78,
    housing: ["apartment", "longStay", "coliving"],
    palette: ["#C2571A", "#2E86AB", "#F4ECDF"],
    coworkings: [
      { name: "Rio Vermelho Coletivo (exemplo)", note: { pt: "Salas de reunião por hora", en: "Meeting rooms by the hour", es: "Salas de reunión por hora" } },
      { name: "Barra Desk (exemplo)", note: { pt: "Passe semanal", en: "Weekly pass", es: "Pase semanal" } },
    ],
    summary: {
      pt: "Capital com vida cultural intensa e boa oferta de aluguel por temporada fora do verão. Pesquisar o bairro é essencial para segurança e deslocamento.",
      en: "A state capital with an intense cultural life and good seasonal rentals outside summer. Researching the neighborhood is essential for safety and getting around.",
      es: "Capital con intensa vida cultural y buena oferta de alquiler temporario fuera del verano. Investigar el barrio es esencial para la seguridad y los traslados.",
    },
    highlights: [
      { pt: "Mesmo fuso e sem câmbio", en: "Same time zone and no currency exchange", es: "Mismo huso y sin cambio de moneda" },
      { pt: "Aluguel por temporada mais barato fora do verão", en: "Cheaper seasonal rentals outside summer", es: "Alquiler temporario más barato fuera del verano" },
    ],
    considerations: [
      { pt: "Segurança varia bastante entre bairros", en: "Safety varies a lot between neighborhoods", es: "La seguridad varía mucho entre barrios" },
      { pt: "Preços sobem no verão e no Carnaval", en: "Prices rise in summer and during Carnival", es: "Los precios suben en verano y en Carnaval" },
    ],
    comments: [
      { id: "ssc1", authorId: "julia", lang: "pt", createdAt: ago(16), text: "Peça para conversar por vídeo com quem anuncia o apartamento antes de pagar qualquer sinal. Me ofereceram um imóvel que não existia." },
    ],
  },
  {
    id: "belo-horizonte",
    city: { pt: "Belo Horizonte" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 4200, max: 6600 },
    connectivity: 84,
    housing: ["apartment", "longStay", "temporary"],
    palette: ["#7A4E2D", "#D9A441", "#F2ECE3"],
    coworkings: [
      { name: "Savassi Hub (exemplo)", note: { pt: "Comunidade de tecnologia e eventos", en: "Tech community and events", es: "Comunidad tecnológica y eventos" } },
    ],
    summary: {
      pt: "Capital com boa infraestrutura digital, muitos coworkings e custo menor que o do eixo Rio–São Paulo. Fica perto de cidades históricas para fins de semana.",
      en: "A state capital with good digital infrastructure, many coworking spaces and lower costs than Rio and São Paulo. Close to historic towns for weekends.",
      es: "Capital con buena infraestructura digital, muchos coworkings y costo menor que Río y São Paulo. Cerca de ciudades históricas para los fines de semana.",
    },
    highlights: [
      { pt: "Boa conectividade e oferta de coworkings", en: "Good connectivity and coworking options", es: "Buena conectividad y oferta de coworkings" },
      { pt: "Rotina urbana fácil de manter", en: "An urban routine that is easy to keep", es: "Rutina urbana fácil de mantener" },
    ],
    considerations: [
      { pt: "Cidade com muitas ladeiras; escolha um bairro perto do coworking", en: "A hilly city; choose a neighborhood close to your coworking", es: "Ciudad con muchas cuestas; elige un barrio cerca del coworking" },
      { pt: "Pouca vida noturna em alguns bairros residenciais", en: "Quiet nightlife in some residential areas", es: "Poca vida nocturna en algunos barrios residenciales" },
    ],
    comments: [],
  },
  {
    id: "recife",
    city: { pt: "Recife" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 3900, max: 6300 },
    connectivity: 83,
    housing: ["apartment", "coliving", "longStay"],
    palette: ["#0F7C8C", "#F0A35E", "#F3EEE5"],
    coworkings: [
      { name: "Porto Digital Desk (exemplo)", note: { pt: "Perto de empresas de tecnologia", en: "Close to tech companies", es: "Cerca de empresas de tecnología" } },
    ],
    summary: {
      pt: "Polo de tecnologia do Nordeste, com coworkings e eventos da área. Boa opção para quem quer combinar trabalho remoto e contato com profissionais do setor.",
      en: "A tech hub in the Northeast, with coworking spaces and industry events. A good option for combining remote work with meeting people in the field.",
      es: "Polo tecnológico del Nordeste, con coworkings y eventos del sector. Buena opción para combinar trabajo remoto y contacto con profesionales.",
    },
    highlights: [
      { pt: "Comunidade de tecnologia ativa", en: "Active tech community", es: "Comunidad tecnológica activa" },
      { pt: "Sem câmbio, mesmo fuso de Brasília", en: "No currency exchange, same time zone as Brasília", es: "Sin cambio de moneda, mismo huso que Brasilia" },
    ],
    considerations: [
      { pt: "Calor e chuvas fortes entre abril e julho", en: "Heat and heavy rain between April and July", es: "Calor y lluvias fuertes entre abril y julio" },
      { pt: "Segurança varia entre bairros", en: "Safety varies between neighborhoods", es: "La seguridad varía entre barrios" },
    ],
    comments: [],
  },
  {
    id: "rio-de-janeiro",
    city: { pt: "Rio de Janeiro" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 5500, max: 9500 },
    connectivity: 85,
    housing: ["apartment", "coliving", "longStay"],
    palette: ["#1F5F8B", "#E8B04B", "#F4EEE4"],
    coworkings: [
      { name: "Santa Teresa Hub (exemplo)", note: { pt: "Mesas fixas e cabines para chamadas", en: "Fixed desks and call booths", es: "Escritorios fijos y cabinas para llamadas" } },
      { name: "Centro Coletivo (exemplo)", note: { pt: "Perto do metrô", en: "Close to the subway", es: "Cerca del metro" } },
    ],
    summary: {
      pt: "Cidade grande com boa internet e muitos coworkings. O custo varia muito entre bairros, e o deslocamento pesa na rotina.",
      en: "A big city with good internet and many coworkings. Costs vary a lot between neighborhoods, and commuting weighs on the routine.",
      es: "Ciudad grande con buena internet y muchos coworkings. El costo varía mucho entre barrios y los traslados pesan en la rutina.",
    },
    highlights: [
      { pt: "Mesmo fuso e sem câmbio", en: "Same time zone and no currency exchange", es: "Mismo huso y sin cambio de moneda" },
      { pt: "Muitas opções de coworking e eventos", en: "Many coworking options and events", es: "Muchas opciones de coworking y eventos" },
    ],
    considerations: [
      { pt: "Aluguel por temporada caro na zona sul e no verão", en: "Seasonal rentals are pricey in the south zone and in summer", es: "Alquiler temporario caro en la zona sur y en verano" },
      { pt: "Pesquise o trajeto entre moradia e coworking", en: "Research the route between home and coworking", es: "Investiga el trayecto entre vivienda y coworking" },
    ],
    comments: [
      { id: "rjc1", authorId: "lucas", lang: "pt", createdAt: ago(9), text: "Fiquei em Botafogo e trabalhei de um coworking a duas estações de metrô. Ajudou a não depender de carro de aplicativo." },
    ],
  },
  {
    id: "curitiba",
    city: { pt: "Curitiba" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 3800, max: 6200 },
    connectivity: 86,
    housing: ["apartment", "longStay"],
    palette: ["#2F6B4F", "#C9D8C5", "#F3EFE6"],
    coworkings: [
      { name: "Batel Work (exemplo)", note: { pt: "Ambiente silencioso, bom para reuniões", en: "Quiet space, good for meetings", es: "Ambiente silencioso, bueno para reuniones" } },
      { name: "Rebouças Digital (exemplo)", note: { pt: "Passe diário acessível", en: "Affordable day pass", es: "Pase diario accesible" } },
    ],
    summary: {
      pt: "Capital organizada, com transporte público estruturado e custo moderado. O inverno é frio para quem vem de outras regiões.",
      en: "An organized state capital with structured public transit and moderate costs. Winter is cold for people from other regions.",
      es: "Capital organizada, con transporte público estructurado y costo moderado. El invierno es frío para quien viene de otras regiones.",
    },
    highlights: [
      { pt: "Internet estável na maior parte da cidade", en: "Stable internet in most of the city", es: "Internet estable en la mayor parte de la ciudad" },
      { pt: "Bom primeiro teste de rotina fora de casa", en: "A good first test of routine away from home", es: "Buena primera prueba de rutina fuera de casa" },
    ],
    considerations: [
      { pt: "Inverno frio e úmido: leve roupa adequada", en: "Cold, damp winter: pack accordingly", es: "Invierno frío y húmedo: lleva ropa adecuada" },
      { pt: "Menos oferta de coliving", en: "Fewer coliving options", es: "Menos oferta de coliving" },
    ],
    comments: [
      { id: "cwc1", authorId: "julia", lang: "pt", createdAt: ago(21), text: "Foi minha primeira viagem trabalhando. Fiquei um mês num apartamento perto do centro e consegui manter os mesmos horários de casa." },
    ],
  },
  {
    id: "porto-alegre",
    city: { pt: "Porto Alegre" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 3700, max: 6000 },
    connectivity: 83,
    housing: ["apartment", "longStay", "coliving"],
    palette: ["#8A4B2A", "#E3C9A8", "#F5EFE6"],
    coworkings: [
      { name: "Gasômetro Lab (exemplo)", note: { pt: "Vista para o Guaíba", en: "Views over the Guaíba", es: "Vista al Guaíba" } },
      { name: "Moinhos Desk (exemplo)", note: { pt: "Planos mensais", en: "Monthly plans", es: "Planes mensuales" } },
    ],
    summary: {
      pt: "Cidade com vida cultural e universitária ativa e custo moderado. Fica perto do Uruguai e da Argentina para um próximo passo.",
      en: "A city with an active cultural and university life and moderate costs. Close to Uruguay and Argentina for a next step.",
      es: "Ciudad con vida cultural y universitaria activa y costo moderado. Queda cerca de Uruguay y Argentina para un próximo paso.",
    },
    highlights: [
      { pt: "Custo de moradia moderado", en: "Moderate housing costs", es: "Costo de vivienda moderado" },
      { pt: "Comunidade de tecnologia ativa", en: "Active tech community", es: "Comunidad tecnológica activa" },
    ],
    considerations: [
      { pt: "Confira áreas afetadas por enchentes recentes antes de alugar", en: "Check areas affected by recent floods before renting", es: "Revisa zonas afectadas por inundaciones recientes antes de alquilar" },
      { pt: "Verão quente e inverno frio", en: "Hot summer and cold winter", es: "Verano caluroso e invierno frío" },
    ],
    comments: [
      { id: "poc1", authorId: "ana", lang: "pt", createdAt: ago(27), text: "Pergunte ao anfitrião se o prédio tem gerador. Ter energia estável fez diferença nas semanas de chuva forte." },
    ],
  },
  {
    id: "fortaleza",
    city: { pt: "Fortaleza" },
    country: { pt: "Brasil", en: "Brazil", es: "Brasil" },
    region: "brazil",
    languages: ["pt"],
    timezone: "UTC−3",
    monthlyCost: { min: 3500, max: 6000 },
    connectivity: 84,
    housing: ["apartment", "longStay", "workExchange"],
    palette: ["#0F7C8C", "#F2C14E", "#F6EFE2"],
    coworkings: [
      { name: "Iracema Coletivo (exemplo)", note: { pt: "Perto da orla", en: "Near the waterfront", es: "Cerca de la costanera" } },
      { name: "Aldeota Office (exemplo)", note: { pt: "Salas privativas por hora", en: "Private rooms by the hour", es: "Salas privadas por hora" } },
    ],
    summary: {
      pt: "Calor o ano todo e custo moderado. A cidade recebe cabos submarinos de internet, e a conexão costuma ser boa nos bairros centrais.",
      en: "Warm all year and moderately priced. The city is a landing point for submarine internet cables, and connections are usually good in central areas.",
      es: "Calor todo el año y costo moderado. La ciudad recibe cables submarinos de internet y la conexión suele ser buena en los barrios centrales.",
    },
    highlights: [
      { pt: "Clima quente e estável", en: "Warm, stable weather", es: "Clima cálido y estable" },
      { pt: "Mesmo fuso e sem câmbio", en: "Same time zone and no currency exchange", es: "Mismo huso y sin cambio de moneda" },
    ],
    considerations: [
      { pt: "Calor forte: confira ar-condicionado no anúncio", en: "Strong heat: check for air conditioning in the listing", es: "Calor fuerte: revisa si el anuncio tiene aire acondicionado" },
      { pt: "Preços sobem em julho e no fim do ano", en: "Prices rise in July and at year-end", es: "Los precios suben en julio y a fin de año" },
    ],
    comments: [
      { id: "fzc1", authorId: "kwame", lang: "en", createdAt: ago(14), text: "Great internet in Meireles. I'd book the first week near a coworking and only then choose a longer rental." },
    ],
  },
  {
    id: "lisboa",
    city: { pt: "Lisboa", en: "Lisbon", es: "Lisboa" },
    country: { pt: "Portugal", en: "Portugal", es: "Portugal" },
    region: "europe",
    languages: ["pt", "en"],
    timezone: "UTC+0",
    monthlyCost: { min: 8800, max: 13200 },
    connectivity: 88,
    housing: ["coliving", "longStay", "apartment"],
    palette: ["#0E5E63", "#F2B880", "#E9E4D8"],
    coworkings: [
      { name: "Ladeira Coworking (exemplo)", note: { pt: "Salas de chamada e passe mensal", en: "Call booths and monthly pass", es: "Cabinas para llamadas y pase mensual" } },
      { name: "Casa Azulejo Hub (exemplo)", note: { pt: "Eventos semanais de comunidade", en: "Weekly community events", es: "Eventos semanales de comunidad" } },
    ],
    summary: {
      pt: "Destino frequente para quem fala português, com boa infraestrutura e comunidade internacional ativa. A procura elevada pressiona o custo de moradia.",
      en: "A popular destination for Portuguese speakers, with good infrastructure and an active international community. High demand pushes up housing costs.",
      es: "Destino frecuente para quienes hablan portugués, con buena infraestructura y una comunidad internacional activa. La alta demanda encarece la vivienda.",
    },
    highlights: [
      { pt: "Idioma facilita a adaptação para brasileiros", en: "The language makes adapting easier for Brazilians", es: "El idioma facilita la adaptación para brasileños" },
      { pt: "Muitos coworkings e encontros de comunidade", en: "Many coworking spaces and community meetups", es: "Muchos coworkings y encuentros de comunidad" },
      { pt: "Transporte público bem conectado", en: "Well-connected public transport", es: "Transporte público bien conectado" },
    ],
    considerations: [
      { pt: "Moradia cara e concorrida, especialmente no verão", en: "Expensive, competitive housing, especially in summer", es: "Vivienda cara y disputada, sobre todo en verano" },
      { pt: "Impacto da gentrificação sobre moradores locais", en: "Impact of gentrification on local residents", es: "Impacto de la gentrificación en los residentes locales" },
      { pt: "Fuso de 3 a 4 horas à frente do Brasil", en: "3 to 4 hours ahead of Brazil", es: "De 3 a 4 horas por delante de Brasil" },
    ],
    comments: [
      { id: "lc1", authorId: "ana", lang: "pt", createdAt: ago(20), text: "Reserve pelo menos o primeiro mês antes de chegar. Procurar quarto já na cidade foi bem mais caro do que eu imaginava." },
      { id: "lc2", authorId: "kwame", lang: "en", createdAt: ago(41), text: "Great coworking scene, but check that your lease includes utilities. Winters inside old buildings can be cold." },
    ],
  },
  {
    id: "cdmx",
    city: { pt: "Cidade do México", en: "Mexico City", es: "Ciudad de México" },
    country: { pt: "México", en: "Mexico", es: "México" },
    region: "latam",
    languages: ["es", "en"],
    timezone: "UTC−6",
    monthlyCost: { min: 6600, max: 10400 },
    connectivity: 79,
    housing: ["coliving", "apartment", "temporary"],
    palette: ["#BE5436", "#F4D35E", "#2D3047"],
    coworkings: [
      { name: "Patio Roma Coworking (exemplo)", note: { pt: "Ambiente silencioso e internet com redundância", en: "Quiet environment and redundant internet", es: "Ambiente silencioso e internet redundante" } },
      { name: "Jacaranda Work Club (exemplo)", note: { pt: "Diárias acessíveis", en: "Affordable day passes", es: "Pases diarios accesibles" } },
    ],
    summary: {
      pt: "Metrópole com vida cultural intensa e grande comunidade remota. Bairros variam muito em segurança e custo; pesquisar a região é essencial.",
      en: "A metropolis with an intense cultural life and a large remote community. Neighborhoods vary widely in safety and cost, so researching the area is essential.",
      es: "Metrópolis con intensa vida cultural y una gran comunidad remota. Los barrios varían mucho en seguridad y costo; investigar la zona es esencial.",
    },
    highlights: [
      { pt: "Fuso compatível com equipes nas Américas", en: "Time zone compatible with teams in the Americas", es: "Huso compatible con equipos en América" },
      { pt: "Oferta ampla de coworkings e cafés", en: "Wide range of coworking spaces and cafés", es: "Amplia oferta de coworkings y cafés" },
    ],
    considerations: [
      { pt: "Altitude elevada pode exigir adaptação", en: "High altitude may require adjustment", es: "La altitud puede requerir adaptación" },
      { pt: "Segurança varia bastante entre bairros", en: "Safety varies a lot between neighborhoods", es: "La seguridad varía mucho entre barrios" },
      { pt: "Debate local sobre aumento de aluguéis", en: "Local debate about rising rents", es: "Debate local sobre el aumento de los alquileres" },
    ],
    comments: [
      { id: "mc1", authorId: "diego", lang: "es", createdAt: ago(9), text: "Vale la pena tener un plan B de internet: en temporada de lluvias hubo cortes de luz en mi edificio un par de veces." },
      { id: "mc2", authorId: "julia", lang: "pt", createdAt: ago(30), text: "Fiquei duas semanas e amei, mas senti o fuso nas reuniões com o Brasil. Organize sua agenda antes." },
    ],
  },
  {
    id: "buenos-aires",
    city: { pt: "Buenos Aires" },
    country: { pt: "Argentina", en: "Argentina", es: "Argentina" },
    region: "latam",
    languages: ["es"],
    timezone: "UTC−3",
    monthlyCost: { min: 5500, max: 9400 },
    connectivity: 74,
    housing: ["apartment", "temporary", "longStay"],
    palette: ["#3858A5", "#E8C9A0", "#F5F1EA"],
    coworkings: [
      { name: "Palermo Norte Cowork (exemplo)", note: { pt: "Espaço amplo com cabines", en: "Spacious with booths", es: "Espacio amplio con cabinas" } },
    ],
    summary: {
      pt: "Mesmo fuso de Brasília e vida cultural rica. A economia instável faz com que preços e formas de pagamento mudem com frequência.",
      en: "Same time zone as Brasília and a rich cultural life. An unstable economy means prices and payment methods change often.",
      es: "Mismo huso que Brasilia y una vida cultural rica. La economía inestable hace que precios y medios de pago cambien con frecuencia.",
    },
    highlights: [
      { pt: "Mesmo fuso horário do Brasil", en: "Same time zone as Brazil", es: "Mismo huso horario que Brasil" },
      { pt: "Cena cultural e gastronômica intensa", en: "Intense cultural and food scene", es: "Intensa escena cultural y gastronómica" },
    ],
    considerations: [
      { pt: "Inflação e câmbio exigem atenção diária", en: "Inflation and exchange rates require daily attention", es: "La inflación y el tipo de cambio requieren atención diaria" },
      { pt: "Contratos de aluguel temporário variam muito", en: "Temporary rental contracts vary a lot", es: "Los contratos de alquiler temporario varían mucho" },
    ],
    comments: [
      { id: "bc1", authorId: "diego", lang: "es", createdAt: ago(18), text: "Consulten siempre cómo conviene pagar el alquiler antes de llegar; las condiciones cambian rápido." },
    ],
  },
  {
    id: "medellin",
    city: { pt: "Medellín" },
    country: { pt: "Colômbia", en: "Colombia", es: "Colombia" },
    region: "latam",
    languages: ["es"],
    timezone: "UTC−5",
    monthlyCost: { min: 5000, max: 8200 },
    connectivity: 76,
    housing: ["coliving", "apartment", "workExchange"],
    palette: ["#157A4A", "#F1C27D", "#EFEAE0"],
    coworkings: [
      { name: "Montaña Coworking (exemplo)", note: { pt: "Terraço e salas de reunião", en: "Rooftop and meeting rooms", es: "Terraza y salas de reunión" } },
      { name: "Eterna Primavera Hub (exemplo)", note: { pt: "Comunidade bilíngue", en: "Bilingual community", es: "Comunidad bilingüe" } },
    ],
    summary: {
      pt: "Clima ameno o ano todo e comunidade remota grande. É importante entender os impactos da chegada de estrangeiros nos bairros mais procurados.",
      en: "Mild climate all year and a large remote community. It's important to understand the impact of incoming foreigners on the most sought-after neighborhoods.",
      es: "Clima templado todo el año y una gran comunidad remota. Es importante entender el impacto de la llegada de extranjeros en los barrios más buscados.",
    },
    highlights: [
      { pt: "Clima estável favorece rotina de trabalho", en: "Stable climate supports a work routine", es: "El clima estable favorece la rutina de trabajo" },
      { pt: "Muitas opções de coliving", en: "Many coliving options", es: "Muchas opciones de coliving" },
    ],
    considerations: [
      { pt: "Segurança e golpes em aplicativos de encontro", en: "Safety and scams on dating apps", es: "Seguridad y estafas en apps de citas" },
      { pt: "Fuso 2 horas atrás de Brasília", en: "2 hours behind Brasília", es: "2 horas detrás de Brasilia" },
    ],
    comments: [
      { id: "mdc1", authorId: "diego", lang: "es", createdAt: ago(6), text: "Busquen barrios fuera de los más turísticos: se integra mejor con la comunidad local y los precios son más justos." },
      { id: "mdc2", authorId: "diego", lang: "en", createdAt: ago(50), text: "The coliving I stayed at had backup power, which saved me during two client demos." },
    ],
  },
  {
    id: "valencia",
    city: { pt: "Valência", en: "Valencia", es: "Valencia" },
    country: { pt: "Espanha", en: "Spain", es: "España" },
    region: "europe",
    languages: ["es", "en"],
    timezone: "UTC+1",
    monthlyCost: { min: 8200, max: 12100 },
    connectivity: 90,
    housing: ["apartment", "coliving", "longStay"],
    palette: ["#6B4FA0", "#F3B391", "#F1ECE4"],
    coworkings: [
      { name: "Turia Studio (exemplo)", note: { pt: "Internet por fibra e café incluso", en: "Fiber internet and coffee included", es: "Fibra óptica y café incluido" } },
    ],
    summary: {
      pt: "Cidade média, plana e com ciclovias, com custo menor que outras capitais europeias. A Espanha tem regras específicas para estadias de trabalho remoto.",
      en: "A flat, mid-sized city with bike lanes and lower costs than other European capitals. Spain has specific rules for remote-work stays.",
      es: "Ciudad mediana, plana y con ciclovías, más económica que otras capitales europeas. España tiene reglas específicas para estancias de trabajo remoto.",
    },
    highlights: [
      { pt: "Excelente conectividade de fibra", en: "Excellent fiber connectivity", es: "Excelente conectividad por fibra" },
      { pt: "Cidade fácil de percorrer de bicicleta", en: "Easy to get around by bike", es: "Fácil de recorrer en bicicleta" },
    ],
    considerations: [
      { pt: "Regras migratórias exigem pesquisa em fontes oficiais", en: "Immigration rules require research in official sources", es: "Las reglas migratorias requieren investigar en fuentes oficiales" },
      { pt: "Fuso 4 horas à frente de Brasília", en: "4 hours ahead of Brasília", es: "4 horas por delante de Brasilia" },
    ],
    comments: [
      { id: "vc1", authorId: "kwame", lang: "en", createdAt: ago(15), text: "Very calm city to work from. Do your homework on visa requirements for your specific nationality, because it really differs." },
    ],
  },
  {
    id: "chiang-mai",
    city: { pt: "Chiang Mai" },
    country: { pt: "Tailândia", en: "Thailand", es: "Tailandia" },
    region: "asia",
    languages: ["en"],
    timezone: "UTC+7",
    monthlyCost: { min: 4400, max: 7200 },
    connectivity: 80,
    housing: ["longStay", "coliving", "temporary"],
    palette: ["#B82630", "#E9C46A", "#F4EFE6"],
    coworkings: [
      { name: "Nimman Desk (exemplo)", note: { pt: "Aberto 24 horas", en: "Open 24 hours", es: "Abierto 24 horas" } },
      { name: "Old City Commons (exemplo)", note: { pt: "Eventos de integração", en: "Social events", es: "Eventos de integración" } },
    ],
    summary: {
      pt: "Comunidade nômade consolidada e custo baixo, mas com fuso muito distante das Américas e temporada de queimadas que afeta a qualidade do ar.",
      en: "An established nomad community and low costs, but a time zone far from the Americas and a burning season that affects air quality.",
      es: "Comunidad nómada consolidada y costo bajo, pero con un huso muy lejano a América y una temporada de quemas que afecta la calidad del aire.",
    },
    highlights: [
      { pt: "Custo de vida acessível", en: "Affordable cost of living", es: "Costo de vida accesible" },
      { pt: "Comunidade internacional grande", en: "Large international community", es: "Gran comunidad internacional" },
    ],
    considerations: [
      { pt: "Fuso de 10 horas em relação a Brasília", en: "10-hour difference from Brasília", es: "10 horas de diferencia con Brasilia" },
      { pt: "Qualidade do ar ruim entre fevereiro e abril", en: "Poor air quality between February and April", es: "Mala calidad del aire entre febrero y abril" },
      { pt: "Barreira de idioma fora das áreas turísticas", en: "Language barrier outside tourist areas", es: "Barrera idiomática fuera de las zonas turísticas" },
    ],
    comments: [
      { id: "cc1", authorId: "mei", lang: "en", createdAt: ago(4), text: "Plan your months around the burning season. I now spend February to April somewhere else." },
    ],
  },
  {
    id: "montevideu",
    city: { pt: "Montevidéu", en: "Montevideo", es: "Montevideo" },
    country: { pt: "Uruguai", en: "Uruguay", es: "Uruguay" },
    region: "latam",
    languages: ["es"],
    timezone: "UTC−3",
    monthlyCost: { min: 7700, max: 11600 },
    connectivity: 86,
    housing: ["apartment", "longStay", "temporary"],
    palette: ["#2D6A8E", "#D9C5A0", "#F2EEE6"],
    coworkings: [
      { name: "Rambla Coworking (exemplo)", note: { pt: "Vista para o rio e salas privativas", en: "River view and private rooms", es: "Vista al río y salas privadas" } },
    ],
    summary: {
      pt: "Cidade tranquila, com ótima cobertura de internet e mesmo fuso do Brasil. Custo de vida mais alto que a média da região.",
      en: "A calm city with great internet coverage and the same time zone as Brazil. Cost of living above the regional average.",
      es: "Ciudad tranquila, con excelente cobertura de internet y mismo huso que Brasil. Costo de vida por encima del promedio regional.",
    },
    highlights: [
      { pt: "Infraestrutura digital robusta", en: "Robust digital infrastructure", es: "Infraestructura digital robusta" },
      { pt: "Ritmo de vida mais calmo", en: "Slower pace of life", es: "Ritmo de vida más tranquilo" },
    ],
    considerations: [
      { pt: "Custo acima de outros destinos latino-americanos", en: "Higher cost than other Latin American destinations", es: "Costo superior a otros destinos latinoamericanos" },
      { pt: "Inverno frio e úmido", en: "Cold, damp winter", es: "Invierno frío y húmedo" },
    ],
    comments: [],
  },
];

export function getDestination(id: string) {
  return destinations.find((d) => d.id === id);
}

/**
 * Fotos de placeholder (licença Unsplash), carregadas do CDN images.unsplash.com.
 * Créditos em `credit`/`page`. Se uma URL sair do ar, o componente <Photo> mostra
 * a cor de fundo no lugar. Retratos dos perfis fictícios são de banco de imagens
 * e não representam as pessoas descritas.
 */
export interface PhotoRef { src: string; alt: string; credit: string; page: string }

/** Monta a URL do CDN com recorte e largura. */
export const unsplash = (src: string, w = 1200) =>
  src ? `${src}${src.includes("?") ? "&" : "?"}auto=format&fit=crop&w=${w}&q=70` : "";

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  // Chaves = id do destino em src/data/destinations.ts
  destinations: {
    florianopolis: { src: u("1565574337618-b08146e94992"), alt: "Prédios da Beira-Mar Norte diante do mar em Florianópolis", credit: "Eduardo Zmievski", page: "https://unsplash.com/photos/city-with-high-rise-buildings-viewing-blue-sea-under-blue-and-white-skies-IhknpZPSKnw" },
    "alto-paraiso": { src: u("1621698834440-e13a8882195a"), alt: "Serras e cerrado da Chapada dos Veadeiros sob céu azul", credit: "J. Balla Photography", page: "https://unsplash.com/photos/w_uy9e2FZ3M" },
    salvador: { src: u("1640884216864-b26b780ff102"), alt: "Ladeira de pedra com casarões coloridos no Pelourinho", credit: "Celso Hashimoto", page: "https://unsplash.com/photos/a-cobblestone-street-lined-with-colorful-buildings-ITt1J1byT6Y" },
    "belo-horizonte": { src: u("1566830790860-f9cad9d4cfbd"), alt: "Praça da Liberdade com alameda de palmeiras imperiais", credit: "Thay Pellerin", page: "https://unsplash.com/photos/white-and-gray-stone-building-KCcrQM9A6ow" },
    recife: { src: u("1577039508937-99c3b639ba77"), alt: "Casario colorido às margens do rio Capibaribe", credit: "thiago japyassu", page: "https://unsplash.com/photos/white-brown-and-yellow-building-l7fds9EoG1g" },
    "rio-de-janeiro": { src: u("1624451180252-e7bee2b9abbb"), alt: "Lagoa Rodrigo de Freitas com o Morro Dois Irmãos ao fundo, em dia claro", credit: "Laina Luna", page: "https://unsplash.com/photos/body-of-water-near-mountain-under-blue-sky-during-daytime-16-1qbeAp0w" },
    curitiba: { src: u("1785812455295-7d5b1f1ac53b"), alt: "Estufa do Jardim Botânico de Curitiba com canteiros de flores amarelas", credit: "Mario Gogh", page: "https://unsplash.com/photos/curitiba-botanical-garden-greenhouse-with-yellow-flowers-and-walking-people-BME5WwsdLXE" },
    "porto-alegre": { src: u("1632516654640-adc4c3681255"), alt: "Usina do Gasômetro e prédios do Centro vistos do Guaíba", credit: "Juliana Romão", page: "https://unsplash.com/photos/a-large-body-of-water-with-buildings-in-the-background-Rjzkr2Ri8sM" },
    fortaleza: { src: u("1604955084984-942d3d911403"), alt: "Prédios da orla de Fortaleza à beira-mar em dia de sol", credit: "Jaime Dantas", page: "https://unsplash.com/photos/city-buildings-near-sea-under-blue-sky-during-daytime-Kle59ilI4QY" },
    lisboa: { src: u("1585208798174-6cedd86e019a"), alt: "Elétrico amarelo numa rua de prédios históricos de Lisboa", credit: "Aayush Gupta", page: "https://unsplash.com/photos/ljhCEaHYWJ8" },
    cdmx: { src: u("1547686669-9a8cb1a22d91"), alt: "Cúpulas do Palácio de Belas Artes na Cidade do México", credit: "Carlos Aguilar", page: "https://unsplash.com/photos/oGRrpBX2ER4" },
    "buenos-aires": { src: u("1589909202802-8f4aadce1849"), alt: "Obelisco sobre a Avenida 9 de Julio em Buenos Aires", credit: "Nestor Barbitta", page: "https://unsplash.com/photos/obelisco-de-buenos-aires-and-avenue-QhQ4WgX77G0" },
    medellin: { src: u("1548397968-8790c49522db"), alt: "Prédios de Medellín no vale cercado por montanhas", credit: "Andrés Gómez", page: "https://unsplash.com/photos/city-with-high-rise-buildings-near-mountain-view-r5jb6b3XBGE" },
    valencia: { src: u("1761145190274-4558a9a2f74e"), alt: "Cidade das Artes e das Ciências refletida na água em Valência", credit: "Ivan Henwood", page: "https://unsplash.com/photos/modern-architecture-reflected-in-a-bright-blue-pool-cY6iWACCzJQ" },
    "chiang-mai": { src: u("1631485872684-f7a7aaa512d9"), alt: "Chedi dourado de templo em Chiang Mai sob céu azul", credit: "Stefan Meier", page: "https://unsplash.com/photos/gold-and-white-concrete-building-under-blue-sky-during-daytime-TqYGyA_QK7A" },
    montevideu: { src: u("1583270425012-1de82718620e"), alt: "Palácio Salvo entre palmeiras em Montevidéu", credit: "Guilherme Hellwinkel", page: "https://unsplash.com/photos/white-concrete-building-near-palm-trees-during-daytime-B9YoUi7RYiE" },
  } as Record<string, PhotoRef>,
  // Chaves = id do tópico em src/data/content.ts
  housing: {
    coliving: { src: u("1501183638710-841dd1904471"), alt: "Sala compartilhada clara com sofá e plantas", credit: "Outsite Co", page: "https://unsplash.com/photos/living-room-set-with-green-dumb-cane-plant-R-LK3sqLiBw" },
    coworking: { src: u("1527192491265-7e15c55b1ed2"), alt: "Pessoas trabalhando em mesas compartilhadas de um coworking", credit: "Shridhar Gupta", page: "https://unsplash.com/photos/people-sitting-in-front-of-computer-monitors-dZxQn4VEv2M" },
    longStay: { src: u("1502672260266-1c1ef2d93688"), alt: "Sala de apartamento aconchegante com sofá e luz natural", credit: "Patrick Perkins", page: "https://unsplash.com/photos/gray-fabric-loveseat-near-brown-wooden-table-3wylDrjxH-E" },
    workExchange: { src: u("1752491027824-e9006cd14046"), alt: "Área comum de hostel com luzes penduradas e mesa", credit: "T", page: "https://unsplash.com/photos/a-cozy-room-with-string-lights-and-dining-area-zUu9ph989LE" },
    temporary: { src: u("1741156386380-0236c72eb6f9"), alt: "Mão segurando chaves na porta de um imóvel", credit: "Jakub Żerdzicki", page: "https://unsplash.com/photos/holding-house-keys-in-front-of-the-entrance-bqUZEAeWuok" },
    internet: { src: u("1776455569504-47b44afc8662"), alt: "Homem trabalhando no notebook num café perto da janela", credit: "Kounotori", page: "https://unsplash.com/photos/man-working-on-laptop-in-a-cafe-by-the-window-E5llEM1xtWA" },
    safety: { src: u("1779241883587-21546986f21b"), alt: "Rua residencial tranquila com árvores dos dois lados", credit: "Hansheng Zhao", page: "https://unsplash.com/photos/green-trees-line-a-peaceful-residential-street-SkkFuczPylM" },
    cost: { src: u("1757609907613-57c5ad21f12a"), alt: "Pessoas comprando frutas e verduras numa feira ao ar livre", credit: "Jason Ng", page: "https://unsplash.com/photos/yGTdnZ_QWog" },
    community: { src: u("1522202176988-66273c2fd55f"), alt: "Três pessoas conversando e rindo em volta de uma mesa", credit: "Brooke Cagle", page: "https://unsplash.com/photos/three-people-sitting-in-front-of-table-laughing-together-g1Kr4Ozfoac" },
  } as Record<string, PhotoRef>,
  home: {
    hero: { src: u("1775153014232-c97cbddb59cd") + "?rect=350,790,4205,3765", alt: "Mulher trabalha no notebook sentada numa cadeira de acampamento, num mirante com vista para montanhas verdes", credit: "Erik Fabian", page: "https://unsplash.com/photos/woman-working-on-laptop-on-a-scenic-mountain-overlook-LGsUXVkt_Us" },
    planning: { src: u("1488646953014-85cb44e25828"), alt: "Mapa aberto com caderno de anotações, câmera fotográfica e mochila laranja vistos de cima", credit: "Annie Spratt", page: "https://unsplash.com/photos/flat-lay-photography-of-camera-book-and-bag-qyAka7W5uMY" },
    work: { src: u("1777913308049-a2c79af7380a"), alt: "Notebook e celular sobre uma mesa de madeira numa varanda com vista para montanhas", credit: "Marc Wieland", page: "https://unsplash.com/photos/laptop-and-phone-on-a-wooden-table-with-mountain-view-KmlLo59qBJ4" },
    housing: { src: u("1505819244306-ef53954f9648"), alt: "Sobrados coloridos com sacadas numa rua inclinada de Lisboa", credit: "Hugo Sousa", page: "https://unsplash.com/photos/colorful-residential-buildings-in-lisbon-m7_lccaGaYA" },
    community: { src: u("1621112904887-419379ce6824"), alt: "Grupo reunido num jantar ao ar livre, sob varais de luzes, sentado em mantas", credit: "Considerate Agency", page: "https://unsplash.com/photos/outdoor-dinner-party-with-oud-UrzN-8K1PCE" },
    travel: { src: u("1626964799839-aadc2fc1e738"), alt: "Mulher de casaco claro olha o Pão de Açúcar, no Rio de Janeiro, numa manhã de névoa", credit: "Thiago Rocha", page: "https://unsplash.com/photos/woman-in-white-coat-standing-on-rock-formation-near-body-of-water-during-daytime-pnfiRyhfq00" },
  } satisfies Record<string, PhotoRef>,
  // Chaves = id do perfil fictício em src/data/users.ts
  avatars: {
    ana: { src: u("1654404886290-3d27a00bf4fa"), alt: "Retrato de mulher de cabelo cacheado sorrindo", credit: "Michael Starkie", page: "https://unsplash.com/photos/a-woman-with-long-curly-hair-smiling-YOpW7lvK794" },
    diego: { src: u("1500648767791-00dcc994a43e"), alt: "Retrato de homem de cabelo escuro sorrindo", credit: "Jurica Koletić", page: "https://unsplash.com/photos/man-wearing-henley-top-portrait-7YVZYZeITc8" },
    julia: { src: u("1494790108377-be9c29b29330"), alt: "Retrato de mulher jovem sorrindo", credit: "Michael Dam", page: "https://unsplash.com/photos/closeup-photography-of-woman-smiling-mEZ3PoFGs_k" },
    kwame: { src: u("1595211877493-41a4e5f236b3"), alt: "Retrato de homem de óculos sorrindo em fundo claro", credit: "Ryan Hoffman", page: "https://unsplash.com/photos/man-in-black-crew-neck-long-sleeve-shirt-Ft4p5E9HjTQ" },
    camila: { src: u("1581322929625-f4aab333778a"), alt: "Retrato de mulher de cabelo escuro sorrindo", credit: "Jose G. Ortega Castro", page: "https://unsplash.com/photos/smiling-woman-in-black-shirt-3uYHxJ7sd2w" },
    rafael: { src: u("1633367583895-08545d733dfe"), alt: "Retrato de homem de barba sorrindo", credit: "M. Brauer", page: "https://unsplash.com/photos/a-man-with-a-beard-and-a-blue-shirt-W49xnqoy6oc" },
    mei: { src: u("1589525231707-f2de2428f59c"), alt: "Retrato de mulher de cabelo longo", credit: "Thanh Duc PHAN", page: "https://unsplash.com/photos/woman-in-white-tank-top-i5R8hbZFDdc" },
    lucas: { src: u("1695927621677-ec96e048dce2"), alt: "Retrato de homem jovem de cavanhaque sorrindo", credit: "Wellington Ferreira", page: "https://unsplash.com/photos/a-man-with-a-goatee-smiles-at-the-camera-72TE8cWKXRY" },
  } as Record<string, PhotoRef>,
};

/** Foto do perfil fictício (quadrada, pequena), ou undefined para cair nas iniciais. */
export const userAvatar = (id?: string, w = 160) => {
  const ref = id ? photos.avatars[id] : undefined;
  return ref?.src ? `${ref.src}?auto=format&fit=crop&crop=faces&w=${w}&h=${w}&q=70` : undefined;
};

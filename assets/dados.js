/* =========================================================
   LENÇÓIS CENTER TURISMO — DADOS DO SITE E DO CATÁLOGO
   Edite só este arquivo para mudar preços e itens.
   preco: número em reais (ou null = "Consulte")
   por: 'pessoa' (multiplica por adultos + crianças de 2 anos ou mais),
        'dupla' (quadriciclo: mesmo valor para 1 ou 2 pessoas) ou 'grupo' (valor fechado)
   Crianças: a partir de 2 anos pagam o valor cheio; menores de 2 anos não pagam.
   Café da manhã incluso nas diárias. Preços de alta temporada: ainda não informados.
   foto: arquivo dentro da pasta fotos/
   ========================================================= */
window.PRECOS = {
  passeios: {
    'Lagoa Azul': { preco: 130, por: 'pessoa' },
    'Lagoa da Prata': { preco: 130, por: 'pessoa' },
    'Lagoa Bonita': { preco: 130, por: 'pessoa' },
    'Cardosa Boia Cross': { preco: 120, por: 'pessoa' },
    'Atins': { preco: 180, por: 'pessoa' },
    'Caburé de Lancha': { preco: 130, por: 'pessoa' },
    'Quadriciclos': { preco: 650, por: 'dupla' },
    'Santo Amaro': { preco: 300, por: 'pessoa' }
  },
  quartos: { 'Quarto Casal': 220, 'Quarto Família': 500, 'Quarto Triplo': 320 }, // diária, café incluso
  transfer: { ida: null, idaVolta: null,   // São Luís ⇄ Barreirinhas: ainda sob consulta
    atins: { preco: 180, por: 'pessoa' }, santoAmaro: { preco: 350, por: 'pessoa' }, jeri: { preco: 900, por: 'pessoa' } },
  personalizado: { aPartirDe: 1600 },
  criancas: { pagaAPartirDe: 2, desconto: false }
};

window.CATALOGO = [
  { id:'azul', cat:'passeios', chave:'Lagoa Azul', foto:'lagoa-azul.jpg',
    nome:{pt:'Lagoa Azul',en:'Lagoa Azul',es:'Lagoa Azul'},
    desc:{pt:'Paradas nas lagoas mais famosas, com águas cristalinas e paisagens de tirar o fôlego.',en:'Stops at the most famous lagoons, with crystal-clear water and breathtaking views.',es:'Paradas en las lagunas más famosas, con aguas cristalinas y paisajes que quitan el aliento.'} },
  { id:'prata', cat:'passeios', chave:'Lagoa da Prata', foto:'lagoa-da-prata.jpg',
    nome:{pt:'Lagoa da Prata',en:'Lagoa da Prata',es:'Lagoa da Prata'},
    desc:{pt:'Lagoas deslumbrantes e dunas impressionantes num roteiro incrível.',en:'Stunning lagoons and impressive dunes on an amazing route.',es:'Lagunas deslumbrantes y dunas impresionantes en un recorrido increíble.'} },
  { id:'bonita', cat:'passeios', chave:'Lagoa Bonita', foto:'lagoa-bonita.jpg',
    nome:{pt:'Lagoa Bonita',en:'Lagoa Bonita',es:'Lagoa Bonita'},
    desc:{pt:'O pôr do sol mais lindo dos Lençóis Maranhenses.',en:'The most beautiful sunset in Lençóis Maranhenses.',es:'El atardecer más lindo de los Lençóis Maranhenses.'} },
  { id:'cardosa', cat:'passeios', chave:'Cardosa Boia Cross', foto:'cardosa-boia.jpg',
    nome:{pt:'Cardosa Boia Cross',en:'Cardosa River Tubing',es:'Boya en el Río Cardosa'},
    desc:{pt:'Aventura e diversão descendo o Rio Cardosa de boia.',en:'Fun and adventure floating down the Cardosa River on a tube.',es:'Aventura y diversión bajando el río Cardosa en boya.'} },
  { id:'atins', cat:'passeios', chave:'Atins', foto:'atins-lagoa.jpg',
    nome:{pt:'Atins',en:'Atins',es:'Atins'},
    desc:{pt:'Praia paradisíaca, vilarejo charmoso e paisagens incríveis.',en:'Paradise beach, a charming village and incredible scenery.',es:'Playa paradisíaca, un pueblito encantador y paisajes increíbles.'} },
  { id:'cabure', cat:'passeios', chave:'Caburé de Lancha', foto:'rio-preguicas.jpg',
    nome:{pt:'Caburé de Lancha',en:'Caburé by Speedboat',es:'Caburé en Lancha'},
    desc:{pt:'Travessia de lancha pelo Rio Preguiças até a charmosa praia de Caburé.',en:'Speedboat ride along the Preguiças River to charming Caburé beach.',es:'Travesía en lancha por el río Preguiças hasta la encantadora playa de Caburé.'} },
  { id:'quad', cat:'passeios', chave:'Quadriciclos', foto:'quadriciclo.jpg',
    nome:{pt:'Quadriciclos',en:'ATV Tour',es:'Cuatrimotos'},
    desc:{pt:'Aventura sobre as dunas de quadriciclo. Emoção do início ao fim.',en:'Adventure across the dunes by ATV. Thrills from start to finish.',es:'Aventura sobre las dunas en cuatrimoto. Emoción de principio a fin.'} },
  { id:'santoamaro', cat:'passeios', chave:'Santo Amaro', foto:'santo-amaro-lagoa.jpg',
    nome:{pt:'Santo Amaro',en:'Santo Amaro',es:'Santo Amaro'},
    desc:{pt:'Visite as lagoas de Santo Amaro e curta o pôr do sol nas dunas.',en:'Visit the Santo Amaro lagoons and enjoy the sunset over the dunes.',es:'Visita las lagunas de Santo Amaro y disfruta el atardecer en las dunas.'} },
  { id:'casal', cat:'quartos', chave:'Quarto Casal', foto:'quarto-casal.jpg',
    nome:{pt:'Quarto Casal',en:'Double Room',es:'Habitación Doble'},
    desc:{pt:'Até 2 pessoas · ar, Wi-Fi, banheiro privativo.',en:'Up to 2 guests · A/C, Wi-Fi, private bathroom.',es:'Hasta 2 personas · aire, Wi-Fi, baño privado.'} },
  { id:'familia', cat:'quartos', chave:'Quarto Família', foto:'quarto-familia.jpg',
    nome:{pt:'Quarto Família',en:'Family Room',es:'Habitación Familiar'},
    desc:{pt:'Até 4 pessoas · ar, Wi-Fi, frigobar.',en:'Up to 4 guests · A/C, Wi-Fi, minibar.',es:'Hasta 4 personas · aire, Wi-Fi, frigobar.'} },
  { id:'triplo', cat:'quartos', chave:'Quarto Triplo', foto:'quarto-triplo.jpg',
    nome:{pt:'Quarto Triplo',en:'Triple Room',es:'Habitación Triple'},
    desc:{pt:'Até 3 pessoas · ar, Wi-Fi, banheiro privativo.',en:'Up to 3 guests · A/C, Wi-Fi, private bathroom.',es:'Hasta 3 personas · aire, Wi-Fi, baño privado.'} },
  { id:'trIda', cat:'transfer', chave:'ida', foto:'veiculo-lencois.jpg',
    nome:{pt:'Transfer São Luís → Barreirinhas',en:'Transfer São Luís → Barreirinhas',es:'Traslado São Luís → Barreirinhas'},
    desc:{pt:'Aeroporto ou rodoviária até a pousada.',en:'Airport or bus station to the guesthouse.',es:'Aeropuerto o terminal hasta la posada.'} },
  { id:'trVolta', cat:'transfer', chave:'idaVolta', foto:'veiculo-lencois.jpg',
    nome:{pt:'Transfer ida e volta',en:'Round-trip transfer',es:'Traslado ida y vuelta'},
    desc:{pt:'São Luís ⇄ Barreirinhas, carro privativo.',en:'São Luís ⇄ Barreirinhas, private car.',es:'São Luís ⇄ Barreirinhas, auto privado.'} },
  { id:'trAtins', cat:'transfer', chave:'atins', foto:'veiculo-lencois.jpg',
    nome:{pt:'Transfer Barreirinhas → Atins',en:'Transfer Barreirinhas → Atins',es:'Traslado Barreirinhas → Atins'},
    desc:{pt:'Valor por pessoa, saindo da sua pousada.',en:'Price per person, from your guesthouse.',es:'Precio por persona, desde tu posada.'} },
  { id:'trSanto', cat:'transfer', chave:'santoAmaro', foto:'veiculo-lencois.jpg',
    nome:{pt:'Transfer Barreirinhas → Santo Amaro',en:'Transfer Barreirinhas → Santo Amaro',es:'Traslado Barreirinhas → Santo Amaro'},
    desc:{pt:'Valor por pessoa, saindo da sua pousada.',en:'Price per person, from your guesthouse.',es:'Precio por persona, desde tu posada.'} },
  { id:'trJeri', cat:'transfer', chave:'jeri', foto:'veiculo-lencois.jpg',
    nome:{pt:'Transfer Barreirinhas → Jericoacoara',en:'Transfer Barreirinhas → Jericoacoara',es:'Traslado Barreirinhas → Jericoacoara'},
    desc:{pt:'Rota das Emoções. Valor por pessoa.',en:'Rota das Emoções route. Price per person.',es:'Ruta de las Emociones. Precio por persona.'} }
];

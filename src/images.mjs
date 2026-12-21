// Registo das fotografias oficiais (origem e licença: docs/PROJECT_AUDIT.md, "Fotografias").
// key → ficheiro em src/assets/img/official/, texto alternativo (só o que se vê) e legenda (usada apenas no visualizador).
// grade (opcional) aproxima a luz e a saturação de fotografias de origens diferentes; não altera o que mostram.
// Ficheiros presentes na pasta mas fora deste registo não são gerados nem publicados.
export const images = {
  // O forte e os jardins
  cannonHouse: { grade: { brightness: 0.92, saturation: 0.72 }, file: '12633742-cannon.jpg', alt: 'An old iron cannon on a stone plinth, with the white Fort House, its veranda and a bare frangipani tree in evening light', cap: 'The Fort House and a cannon' },
  lawnSea: { grade: { brightness: 0.94, saturation: 0.86 }, file: '23-Lawn-scaled.jpg', alt: 'The lawn inside the fort, with a low stone rampart, a cannon, palms and the sea on the horizon', cap: 'The rampart and the sea' },
  house: { file: '26-Lawn-scaled.jpg', alt: 'The Fort House with its white columns, oxblood base and yellow-edged tiled eaves above the lawn', cap: 'The Fort House' },
  lawnTrees: { file: '24-Lawn-scaled.jpg', alt: 'The white Fort House and its veranda, seen across the lawn under shade trees', cap: 'The lawn' },
  aerial: { grade: { brightness: 0.88, saturation: 0.72 }, file: 'DJI_0202-2.jpg', alt: 'Balibó Fort from the air: a red-roofed house inside a ring of stone walls, on a green hill with the village beside it', cap: 'The fort from the air' },
  cannonFront: { file: 'trust/DSC04502-scaled.jpg', alt: 'The mouth of a rusted cannon in close-up, with the white veranda and red umbrella of the Fort House behind it', cap: 'A cannon in front of the Fort House' },
  gate: { grade: { brightness: 0.84, saturation: 0.72 }, file: 'trust/IMG_1683-gate.jpg', alt: 'The gate of the fort: a stone lintel with three merlons, open timber doors, battlemented walls and the flag of Timor-Leste on its pole', cap: 'The gate' },
  drive: { grade: { saturation: 0.78 }, file: 'resort3.jpg', alt: 'The drive between low timber-clad buildings and trees inside the fort', cap: 'The drive inside the walls' },
  firepit: { file: 'pousada-maliana.jpg', alt: 'The Fort House at dusk, with a small group sitting around a fire on the lawn', cap: 'Dusk on the lawn' },
  sofa: { file: 'restoBG.jpg', alt: 'A red sofa with woven tais cushions on the lawn', cap: 'A seat on the lawn' },
  sunsetSea: { grade: { brightness: 0.8, saturation: 1.12 }, file: 'trust/IMG_7159-full.jpg', alt: 'Sunset over the hills beyond the rampart, with a cannon and a bare tree in the foreground', cap: 'Sunset from the rampart' },
  wallGate: { grade: { brightness: 0.8, saturation: 0.74 }, file: 'trust/IMG_1646-full.jpg', alt: 'The outer wall and gate of the fort between tall trees, with the white Fort House visible through the opening', cap: 'The wall and the gate' },
  fire: { grade: { brightness: 1.15 }, file: 'trust/DSC04599-full.jpg', alt: 'A wood fire burning on the lawn at night, with the lit windows of the Fort House behind', cap: 'A fire on the lawn' },
  veranda: { file: 'trust/IMG_1607-1-full.jpg', alt: 'The Fort House from the lawn, with its columned veranda and tiled roof under a cloudy sky', cap: 'The veranda of the Fort House' },
  // Quartos
  roomDusk: { grade: { brightness: 0.94, saturation: 0.86 }, file: 'trust/IMG_7181-full.jpg', alt: 'A guest room at dusk, with lamps lit beside a wide bed, a woven red runner and glass doors to the hills', cap: 'A guest room at dusk' },
  roomsEntrance: { file: 'trust/Photo-20-03-2015-9-01-54-am-full.jpg', alt: 'Stone steps leading up to the guest-room building, with red timber slats and frangipani trees', cap: 'The way up to the rooms' },
  bathroom: { file: 'trust/Photo-20-03-2015-9-56-08-am-full.jpg', alt: 'A bathroom with a white basin on a dark counter, folded towels and a framed mirror', cap: 'A bathroom' },
  pavilion: { grade: { brightness: 0.88, saturation: 0.72 }, file: 'resort2-1.jpg', alt: 'The long, low guest-room building with red timber slats, standing above an old stone wall', cap: 'The rooms above the old wall' },
  room8: { file: '8-Room-scaled.jpg', alt: 'A guest room with a large bed in white linen, an orange cushion, a desk and a Tour de Timor poster', cap: 'A guest room' },
  roomKing: { file: 'resort2.jpg', alt: 'A guest room with one large bed, a red woven runner and tall windows to the view', cap: 'A room with one large bed' },
  roomTwin: { file: 'trust/twin-room.jpg', alt: 'A guest room with two single beds, each with a red woven runner, and lamps between them', cap: 'A room with two beds' },
  roomDesk: { file: 'resort5.jpg', alt: 'A guest room with a desk, a television, a cane armchair and a red woven runner on the bed', cap: 'A guest room' },
  walkway: { file: 'resort1.jpg', alt: 'The covered walkway outside the rooms, with chairs by the glass doors and hills beyond the rampart', cap: 'The walkway outside the rooms' },
  // Restaurante
  barGold: { file: 'trust/DSC04200-full.jpg', alt: 'Low sun across the bar of the Fort House, with wooden stools, tall windows and a chequered tile floor', cap: 'Evening light in the bar' },
  bar: { grade: { saturation: 0.84 }, file: '19-Alimento-scaled.jpg', alt: 'The bar and dining room with an oxblood and white chequered floor, wooden stools and tall windows', cap: 'The bar' },
  diningRoom: { file: '20-Alimento-scaled.jpg', alt: 'Wooden tables on the chequered floor, with folding doors open to the terrace', cap: 'The dining room' },
  terrace: { file: '18-Alimento-scaled.jpg', alt: 'A terrace table laid with white linen and orange napkins, open to the garden and the hills', cap: 'A table on the terrace' },
  pasta: { grade: { saturation: 0.88 }, file: 'DSC05391-scaled.jpg', alt: 'Spaghetti with prawns and other seafood in a blue striped bowl', cap: 'Seafood spaghetti' },
  grill: { grade: { saturation: 0.88 }, file: 'DSC06036-scaled.jpg', alt: 'Grilled meat with garlic, rice and stir-fried vegetables on a blue patterned plate', cap: 'Grilled meat, rice and vegetables' },
  burger: { grade: { saturation: 0.86 }, file: 'DSC05317-scaled.jpg', alt: 'A burger with lettuce and a fried egg, with a small dish of sauce', cap: 'Burger with a fried egg' },
  // Piscina
  poolDeck: { grade: { brightness: 0.92, saturation: 0.86 }, file: 'Unknown-9-scaled.jpeg', alt: 'The pool and its timber deck, looking out over a wide valley to a line of blue mountains', cap: 'The pool and the mountains' },
  poolPalms: { grade: { brightness: 0.92, saturation: 0.86 }, file: 'Unknown-7-scaled.jpeg', alt: 'Clear water in the pool beside the timber deck, with palms and the sea beyond', cap: 'The pool' },
  poolDusk: { file: 'Unknown-4.jpeg', alt: 'The raised pool, steps and loungers at dusk with a palm tree', cap: 'The pool at dusk' },
  poolSunset: { file: 'Unknown-6.jpeg', alt: 'The sun going down behind trees and a palm, reflected in the pool beside the Fort House', cap: 'Sunset by the pool' },
  loungers: { file: 'Unknown-11.jpeg', alt: 'Loungers on the pool deck facing the hills', cap: 'Loungers facing the hills' },
  // História e comunidade
  works2013: { file: 'trust/fort-house-2013-07.jpg', alt: 'The Fort House in July 2013, without its roof covering and surrounded by scaffolding', cap: 'The Fort House in July 2013' },
  restored: { file: 'trust/IMG_1665-full.jpg', alt: 'The same view of the Fort House after restoration, with white walls and a red roof', cap: 'The Fort House after restoration' },
  museum: { file: 'Museum1.jpg', alt: 'Display panels in the Balibó Fort Veterans’ Museum, headed “Forte Balibó, Muzeu Veteranu”', cap: 'The Veterans’ Museum' },
  memorial: { file: 'Aniv1.jpg', alt: 'Two people laying flowers at a white memorial beside the flags of Timor-Leste and Australia', cap: 'A commemoration at the memorial' },
  trust: { file: 'HouseTrust.jpg', alt: 'The Balibó House Trust building, a single-storey house with a green veranda', cap: 'The Balibó House Trust building' },
  // Eventos
  eventsCentre: { grade: { brightness: 0.94 , saturation: 0.95 }, file: 'trust/IMG20180307180043-full.jpg', alt: 'The events centre, a stone and timber building with a full wall of glass, beside a tree', cap: 'The events centre' },
  eventsRoom: { file: 'trust/IMG20180316154007-full.jpg', alt: 'The events centre laid out with white-clothed tables, a whiteboard and a projection wall', cap: 'Inside the events centre' },
  eventsNight: { file: 'trust/events-centre-night.jpg', alt: 'The events centre lit up at night', cap: 'The events centre at night' },
  // À volta de Balibó
  hotspring: { file: 'hotspring1.jpg', alt: 'A rectangular pool of green water beside a river bed, under a forested hillside', cap: 'Marobo Hot Spring' },
  cave: { file: 'NatCave.jpg', alt: 'Looking up through an opening in the rock inside a natural cave', cap: 'The natural cave' },
  trail: { file: 'TrailWalk.jpg', alt: 'A red and orange sunset sky over the horizon', cap: 'Evening light on the trail' },
  map: { file: 'MapEvents.jpg', alt: 'Illustrated map of Balibó showing the fort, the village, Gruta Morutau, a natural cave and Marobo Hot Springs', cap: 'Illustrated map of Balibó' },
};

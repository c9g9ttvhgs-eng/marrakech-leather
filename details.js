/*
  What the page of each excursion and package tells and shows, in the order of
  the day. It opens with the button Details. The names, the prices and the hours
  are in data.js.

  For each one: pictures (the row at the top), steps (one picture for each step,
  in the same order as the texts), then the texts in the three languages.

  EXAMPLES: how each day goes and what is done on it are examples until the shop
  tells its own. What is said about the places themselves (distances, the
  waterfalls, UNESCO, the hours of sunset) has been checked. Nothing here says
  that lunch or anything else is included in the price: it says that the shop
  confirms it on WhatsApp.
*/
(() => {
  // Every picture once: width, height and what one sees on it.
  const more = 'img/more/', trips = 'img/trips/';
  window.PICTURES = {
    camelsRest: { src: `${trips}hero-small.webp`, w: 900, h: 640, text: { en: 'Camels at the end of the day', fr: 'Dromadaires en fin de journée', es: 'Camellos al final del día' } },
    shadow: { src: `${trips}g-shadow.webp`, w: 734, h: 1100, text: { en: 'A long evening shadow', fr: 'Une longue ombre du soir', es: 'Una larga sombra de la tarde' } },
    evening: { src: `${trips}evening.webp`, w: 900, h: 900, text: { en: 'A line of camels against an orange evening sky', fr: 'Une file de dromadaires devant un ciel du soir orange', es: 'Una fila de camellos ante un cielo naranja al atardecer' } },
    horse: { src: `${trips}g-horse.webp`, w: 1024, h: 768, text: { en: 'A horse at rest in Agafay', fr: 'Un cheval au repos à Agafay', es: 'Un caballo descansando en Agafay' } },
    river: { src: `${trips}g-river.webp`, w: 734, h: 1100, text: { en: 'The Ourika river', fr: 'La rivière Ourika', es: 'El río Ourika' } },
    boats: { src: `${trips}g-boats.webp`, w: 1638, h: 786, text: { en: 'The port of Essaouira', fr: 'Le port d’Essaouira', es: 'El puerto de Essaouira' } },
    ramparts: { src: `${trips}g-ramparts.webp`, w: 1024, h: 683, text: { en: 'The ramparts of Essaouira', fr: 'Les remparts d’Essaouira', es: 'Las murallas de Essaouira' } },
    lane: { src: `${more}lane.webp`, w: 900, h: 600, text: { en: 'A lane in the old town of Marrakech', fr: 'Une ruelle de la médina de Marrakech', es: 'Una calle de la medina de Marrakech' } },
    road: { src: `${more}road.webp`, w: 686, h: 457, text: { en: 'A road through dry, stony country', fr: 'Une route dans un paysage sec et pierreux', es: 'Una carretera por tierra seca y pedregosa' } },
    camels: { src: `${more}camels.webp`, w: 635, h: 423, text: { en: 'Camels grazing on a stony plain', fr: 'Des dromadaires broutent dans une plaine de pierres', es: 'Camellos pastando en una llanura de piedras' } },
    caravan: { src: `${more}caravan.webp`, w: 900, h: 600, text: { en: 'Camels under a red evening sky', fr: 'Des dromadaires sous un ciel rouge du soir', es: 'Camellos bajo un cielo rojo al atardecer' } },
    tea: { src: `${more}tea.webp`, w: 900, h: 600, text: { en: 'A silver teapot and a glass', fr: 'Une théière argentée et un verre', es: 'Una tetera plateada y un vaso' } },
    mint: { src: `${more}mint.webp`, w: 768, h: 512, text: { en: 'A glass of mint tea', fr: 'Un verre de thé à la menthe', es: 'Un vaso de té de menta' } },
    palms: { src: `${more}palms.webp`, w: 900, h: 600, text: { en: 'Sunset over the palm grove of Marrakech', fr: 'Coucher de soleil sur la palmeraie de Marrakech', es: 'Puesta de sol en el palmeral de Marrakech' } },
    dusk: { src: `${more}dusk.webp`, w: 900, h: 600, text: { en: 'Evening on Jemaa el-Fna square', fr: 'Le soir sur la place Jemaa el-Fna', es: 'La noche en la plaza de Jemaa el-Fna' } },
    tagine: { src: `${more}tagine.webp`, w: 900, h: 600, text: { en: 'A tagine with prunes and almonds', fr: 'Un tajine aux pruneaux et aux amandes', es: 'Un tajín con ciruelas y almendras' } },
    couscous: { src: `${more}couscous.webp`, w: 900, h: 600, text: { en: 'Couscous and small salads', fr: 'Du couscous et de petites salades', es: 'Cuscús y ensaladas pequeñas' } },
    setti: { src: `${more}setti.webp`, w: 900, h: 600, text: { en: 'The mountains at Setti Fatma', fr: 'Les montagnes à Setti Fatma', es: 'Las montañas en Setti Fatma' } },
    mule: { src: `${more}mule.webp`, w: 767, h: 511, text: { en: 'A mule loaded with crates in the High Atlas', fr: 'Une mule chargée de caisses dans le Haut Atlas', es: 'Una mula cargada de cajas en el Alto Atlas' } },
    fall: { src: `${more}fall.webp`, w: 900, h: 600, text: { en: 'Walkers by a small waterfall in the High Atlas', fr: 'Des marcheurs près d’une petite cascade du Haut Atlas', es: 'Caminantes junto a una pequeña cascada del Alto Atlas' } },
    snow: { src: `${more}snow.webp`, w: 1024, h: 768, text: { en: 'Snow on the High Atlas above a green valley', fr: 'La neige du Haut Atlas au-dessus d’une vallée verte', es: 'Nieve en el Alto Atlas sobre un valle verde' } },
    hills: { src: `${more}hills.webp`, w: 1024, h: 714, text: { en: 'Green hills at the foot of the High Atlas', fr: 'Des collines vertes au pied du Haut Atlas', es: 'Colinas verdes al pie del Alto Atlas' } },
    valley: { src: `${more}valley.webp`, w: 1024, h: 681, text: { en: 'A valley in the High Atlas', fr: 'Une vallée du Haut Atlas', es: 'Un valle del Alto Atlas' } },
    ledge: { src: `${more}ledge.webp`, w: 1024, h: 681, text: { en: 'A path to a stone house in the High Atlas', fr: 'Un chemin vers une maison de pierre du Haut Atlas', es: 'Un camino a una casa de piedra en el Alto Atlas' } },
    shore: { src: `${more}shore.webp`, w: 900, h: 600, text: { en: 'Gulls over the shore of Essaouira', fr: 'Des mouettes au-dessus du rivage d’Essaouira', es: 'Gaviotas sobre la orilla de Essaouira' } },
    boatyard: { src: `${more}boatyard.webp`, w: 900, h: 600, text: { en: 'A wooden boat being built in Essaouira', fr: 'Un bateau en bois en construction à Essaouira', es: 'Un barco de madera en construcción en Essaouira' } },
    street: { src: `${more}street.webp`, w: 900, h: 600, text: { en: 'A street in the old town of Essaouira', fr: 'Une rue de la médina d’Essaouira', es: 'Una calle de la medina de Essaouira' } },
    trawler: { src: `${more}trawler.webp`, w: 900, h: 600, text: { en: 'A fishing boat in the bay of Essaouira', fr: 'Un bateau de pêche dans la baie d’Essaouira', es: 'Un barco de pesca en la bahía de Essaouira' } },
    fort: { src: `${more}fort.webp`, w: 1024, h: 768, text: { en: 'The tower of the port of Essaouira', fr: 'La tour du port d’Essaouira', es: 'La torre del puerto de Essaouira' } },
    door: { src: `${more}door.webp`, w: 1024, h: 683, text: { en: 'A blue door in Essaouira', fr: 'Une porte bleue à Essaouira', es: 'Una puerta azul en Essaouira' } },
    carpets: { src: `${more}carpets.webp`, w: 683, h: 1024, text: { en: 'Carpets for sale in Essaouira', fr: 'Des tapis à vendre à Essaouira', es: 'Alfombras a la venta en Essaouira' } },
    gull: { src: `${more}gull.webp`, w: 1024, h: 683, text: { en: 'A gull in front of the white town', fr: 'Une mouette devant la ville blanche', es: 'Una gaviota ante la ciudad blanca' } },
    harbour: { src: `${more}harbour.webp`, w: 1024, h: 535, text: { en: 'Blue boats in the evening light', fr: 'Des barques bleues dans la lumière du soir', es: 'Barcas azules con la luz de la tarde' } },
    clock: { src: `${more}clock.webp`, w: 1024, h: 768, text: { en: 'The clock tower and the walls of Essaouira', fr: 'La tour de l’horloge et les murs d’Essaouira', es: 'La torre del reloj y los muros de Essaouira' } }
  };

  // Said on more than one page.
  const PICKUP = {
    en: ['We pick you up', 'We come to the place you wrote in your booking. Cars cannot enter many lanes of the old town: if you are staying there, we agree the nearest meeting point with you on WhatsApp.'],
    fr: ['Nous venons vous chercher', 'Nous venons à l’endroit que vous avez écrit dans votre réservation. Les voitures ne peuvent pas entrer dans beaucoup de ruelles de la médina : si vous y logez, nous fixons avec vous sur WhatsApp le point de rendez-vous le plus proche.'],
    es: ['Te recogemos', 'Vamos al lugar que escribiste en tu reserva. Los coches no pueden entrar en muchas calles de la medina: si te alojas allí, acordamos contigo por WhatsApp el punto de encuentro más cercano.']
  };
  const ROAD = {
    en: ['The road out of the city', 'About 40 km, 45 minutes to an hour. First the city ends, then the fields, and then the stone hills begin.'],
    fr: ['La route hors de la ville', 'Environ 40 km, de 45 minutes à une heure. D’abord la ville s’arrête, puis les champs, et les collines de pierre commencent.'],
    es: ['La carretera', 'Unos 40 km, entre 45 minutos y una hora. Primero termina la ciudad, luego los campos, y entonces empiezan las colinas de piedra.']
  };
  const SHOES = {
    en: 'Wear closed shoes: the ground is all stones.',
    fr: 'Mettez des chaussures fermées : le sol est couvert de pierres.',
    es: 'Lleva zapatos cerrados: el suelo está lleno de piedras.'
  };
  const WARM = {
    en: 'Bring something warm for the evening. The desert cools down fast after sunset, above all in winter.',
    fr: 'Prenez quelque chose de chaud pour le soir. Le désert se refroidit vite après le coucher du soleil, surtout en hiver.',
    es: 'Trae algo de abrigo para la noche. El desierto se enfría rápido al ponerse el sol, sobre todo en invierno.'
  };
  const PRICE = {
    en: 'Before you pay, we confirm with you on WhatsApp what the price includes.',
    fr: 'Avant que vous payiez, nous confirmons avec vous sur WhatsApp ce que le prix comprend.',
    es: 'Antes de que pagues, te confirmamos por WhatsApp qué incluye el precio.'
  };
  const CHILD = {
    en: 'If you travel with a child, tell us on WhatsApp.',
    fr: 'Si vous voyagez avec un enfant, dites-le-nous sur WhatsApp.',
    es: 'Si viajas con un niño, dínoslo por WhatsApp.'
  };

  window.DETAILS = {
    agafay: {
      pictures: ['camelsRest', 'shadow', 'evening', 'mint', 'caravan'],
      steps: ['lane', 'road', 'horse', 'camels', 'tea', 'palms'],
      en: {
        intro: 'Agafay is the desert nearest to Marrakech. It is a desert of stone, not of sand: there are no dunes, only bare, pale hills as far as you can see. On a clear day the High Atlas stands behind them, white with snow in winter.',
        steps: [
          PICKUP.en,
          ROAD.en,
          ['The stone desert', 'Time to walk, to look far and to take photos. It is very quiet here. The ground is hard, so walking is easy in closed shoes.'],
          ['The camels', 'A slow ride over the hills. Someone walks in front and leads the camels, so you do not need to know how to ride.'],
          ['Mint tea', 'A rest with a glass of mint tea, hot and sweet, the way it is served all over Morocco.'],
          ['The sunset and the way back', 'The sun sets at about 6:30 PM in December and 8:40 PM in June. To see it in the desert, choose the last departure of the day. Then we drive you back to where we picked you up.']
        ],
        know: [SHOES.en, WARM.en, 'In summer, bring a hat, sun cream and water.', 'If you do not want to ride a camel, tell us on WhatsApp.', PRICE.en]
      },
      fr: {
        intro: 'Agafay est le désert le plus proche de Marrakech. C’est un désert de pierre, pas de sable : il n’y a pas de dunes, seulement des collines nues et pâles à perte de vue. Par temps clair, le Haut Atlas se dresse derrière elles, blanc de neige en hiver.',
        steps: [
          PICKUP.fr,
          ROAD.fr,
          ['Le désert de pierre', 'Le temps de marcher, de regarder au loin et de prendre des photos. Ici, tout est très calme. Le sol est dur : avec des chaussures fermées, on marche facilement.'],
          ['Les dromadaires', 'Une promenade lente sur les collines. Quelqu’un marche devant et mène les dromadaires : pas besoin de savoir monter.'],
          ['Le thé à la menthe', 'Une pause avec un verre de thé à la menthe, chaud et sucré, comme on le sert partout au Maroc.'],
          ['Le coucher du soleil et le retour', 'Le soleil se couche vers 6:30 PM en décembre et 8:40 PM en juin. Pour le voir dans le désert, choisissez le dernier départ de la journée. Ensuite, nous vous ramenons là où nous sommes venus vous chercher.']
        ],
        know: [SHOES.fr, WARM.fr, 'En été, prenez un chapeau, de la crème solaire et de l’eau.', 'Vous ne voulez pas monter sur un dromadaire ? Dites-le-nous sur WhatsApp.', PRICE.fr]
      },
      es: {
        intro: 'Agafay es el desierto más cercano a Marrakech. Es un desierto de piedra, no de arena: no hay dunas, solo colinas desnudas y pálidas hasta donde alcanza la vista. En los días claros, el Alto Atlas se levanta detrás, blanco de nieve en invierno.',
        steps: [
          PICKUP.es,
          ROAD.es,
          ['El desierto de piedra', 'Tiempo para caminar, mirar a lo lejos y hacer fotos. Aquí todo es muy tranquilo. El suelo es duro: con zapatos cerrados se camina bien.'],
          ['Los camellos', 'Un paseo lento por las colinas. Alguien va delante a pie y guía a los camellos: no hace falta saber montar.'],
          ['Té de menta', 'Un descanso con un vaso de té de menta, caliente y dulce, como se sirve en todo Marruecos.'],
          ['La puesta de sol y la vuelta', 'El sol se pone hacia las 6:30 PM en diciembre y las 8:40 PM en junio. Para verlo en el desierto, elige la última salida del día. Después te llevamos de vuelta al lugar donde te recogimos.']
        ],
        know: [SHOES.es, WARM.es, 'En verano, trae sombrero, crema solar y agua.', '¿Prefieres no montar en camello? Dínoslo por WhatsApp.', PRICE.es]
      }
    },

    ourika: {
      pictures: ['river', 'snow', 'hills', 'valley', 'ledge'],
      steps: ['lane', 'setti', 'mule', 'couscous', 'fall', 'dusk'],
      en: {
        intro: 'The Ourika valley begins where the plain of Marrakech ends. The road follows the river up into the High Atlas, past gardens, walnut trees and villages of red earth, as far as Setti Fatma. Above this village there are seven waterfalls.',
        steps: [
          PICKUP.en,
          ['The road along the river', 'About 60 km, an hour to an hour and a half. The mountains come closer and closer, and then the road runs beside the water. Tell us when you want to stop for a photo.'],
          ['The villages', 'Houses of red earth stand on the slopes above the river. Where the road ends, mules still carry what cars cannot.'],
          ['Lunch by the water', 'Many restaurants put their tables right beside the river. A tagine cooks slowly, so it is a good idea to order it before you walk to the waterfalls.'],
          ['The walk to the waterfalls', 'From Setti Fatma a path goes up over rocks and steps. The first waterfall is 20 to 40 minutes away. You can also stay below and sit by the river.'],
          ['The way back', 'The same road down to the plain. We leave you where we picked you up, in time for the evening on Jemaa el-Fna square.']
        ],
        know: ['Wear shoes that do not slip: the path to the waterfalls is rocky, and wet in places.', 'Bring a jacket. It is cooler than in Marrakech, and cold in winter.', 'On Mondays there is a big country market in the valley, at Tnine Ourika.', 'After heavy rain the river can rise fast. If the weather is bad, we agree another day with you.', PRICE.en]
      },
      fr: {
        intro: 'La vallée de l’Ourika commence là où finit la plaine de Marrakech. La route remonte la rivière dans le Haut Atlas, entre jardins, noyers et villages de terre rouge, jusqu’à Setti Fatma. Au-dessus de ce village, il y a sept cascades.',
        steps: [
          PICKUP.fr,
          ['La route le long de la rivière', 'Environ 60 km, une heure à une heure et demie. Les montagnes se rapprochent, puis la route suit l’eau. Dites-nous quand vous voulez vous arrêter pour une photo.'],
          ['Les villages', 'Des maisons de terre rouge se dressent sur les pentes au-dessus de la rivière. Là où la route s’arrête, les mules portent encore ce que les voitures ne peuvent pas porter.'],
          ['Déjeuner au bord de l’eau', 'Beaucoup de restaurants mettent leurs tables juste au bord de la rivière. Un tajine cuit lentement : mieux vaut le commander avant de monter aux cascades.'],
          ['La marche vers les cascades', 'De Setti Fatma, un chemin monte entre rochers et marches. La première cascade est à 20 à 40 minutes. Vous pouvez aussi rester en bas, au bord de la rivière.'],
          ['Le retour', 'La même route redescend vers la plaine. Nous vous déposons là où nous sommes venus vous chercher, à temps pour la soirée sur la place Jemaa el-Fna.']
        ],
        know: ['Mettez des chaussures qui ne glissent pas : le chemin des cascades est rocheux, et mouillé par endroits.', 'Prenez une veste. Il fait plus frais qu’à Marrakech, et froid en hiver.', 'Le lundi, il y a un grand marché dans la vallée, à Tnine Ourika.', 'Après de fortes pluies, la rivière peut monter vite. S’il fait mauvais, nous fixons un autre jour avec vous.', PRICE.fr]
      },
      es: {
        intro: 'El valle de Ourika empieza donde termina la llanura de Marrakech. La carretera sube junto al río hacia el Alto Atlas, entre huertos, nogales y pueblos de tierra roja, hasta Setti Fatma. Por encima de este pueblo hay siete cascadas.',
        steps: [
          PICKUP.es,
          ['La carretera junto al río', 'Unos 60 km, entre una hora y hora y media. Las montañas se acercan cada vez más y luego la carretera va junto al agua. Dinos cuándo quieres parar para una foto.'],
          ['Los pueblos', 'Hay casas de tierra roja en las laderas, sobre el río. Donde termina la carretera, las mulas todavía llevan lo que los coches no pueden llevar.'],
          ['Comida junto al agua', 'Muchos restaurantes ponen sus mesas justo al lado del río. El tajín se cocina despacio: es mejor pedirlo antes de subir a las cascadas.'],
          ['El camino a las cascadas', 'Desde Setti Fatma sube un camino de rocas y escalones. La primera cascada está a entre 20 y 40 minutos. También puedes quedarte abajo, junto al río.'],
          ['La vuelta', 'La misma carretera baja a la llanura. Te dejamos donde te recogimos, a tiempo para la noche en la plaza de Jemaa el-Fna.']
        ],
        know: ['Lleva zapatos que no resbalen: el camino a las cascadas es rocoso y en algunos sitios está mojado.', 'Trae una chaqueta. Hace más fresco que en Marrakech, y en invierno hace frío.', 'Los lunes hay un gran mercado en el valle, en Tnine Ourika.', 'Después de lluvias fuertes el río puede crecer rápido. Si hace mal tiempo, acordamos otro día contigo.', PRICE.es]
      }
    },

    essaouira: {
      pictures: ['boats', 'gull', 'door', 'fort', 'carpets', 'harbour', 'clock'],
      steps: ['lane', 'shore', 'boatyard', 'ramparts', 'street', 'trawler'],
      en: {
        intro: 'Essaouira is a walled town on the Atlantic, built in the 18th century and long called Mogador. Its old town, white and blue and without cars, has been on the UNESCO World Heritage list since 2001. You hear the sea, the gulls and the wind.',
        steps: [
          ['We pick you up', 'This is the longest of the three trips, so we leave early. We come to the place you wrote in your booking, or to a meeting point near it if cars cannot enter your lane.'],
          ['The road to the ocean', 'About 190 km, two and a half to three hours each way. Near the end you drive through argan trees, which grow almost nowhere in the world but here, in the south-west of Morocco. Then you see the Atlantic.'],
          ['The port', 'Blue boats side by side, nets on the ground, gulls above the fish. Wooden boats are still built here by hand.'],
          ['The ramparts', 'You walk on the walls above the sea, beside a row of old cannons. It is the best place to watch the waves.'],
          ['The old town', 'Narrow streets, white walls and blue doors. People sell carpets, spices and boxes carved from thuya wood, the craft of the town.'],
          ['Lunch, the beach and the way back', 'Grilled fish near the port is the lunch most people choose. The long beach begins right beside the town. In the afternoon we drive you back to Marrakech.']
        ],
        know: ['Bring a light jacket, even in summer: the wind off the sea is strong.', 'In summer it is much cooler than in Marrakech, so it is a good trip for hot days.', `It is a long day in the car. ${CHILD.en}`, PRICE.en]
      },
      fr: {
        intro: 'Essaouira est une ville fortifiée au bord de l’Atlantique, bâtie au XVIIIe siècle et longtemps appelée Mogador. Sa médina blanche et bleue, sans voitures, est inscrite au patrimoine mondial de l’UNESCO depuis 2001. On y entend la mer, les mouettes et le vent.',
        steps: [
          ['Nous venons vous chercher', 'C’est la plus longue des trois excursions, nous partons donc tôt. Nous venons à l’endroit que vous avez écrit dans votre réservation, ou à un point de rendez-vous tout près si les voitures n’entrent pas dans votre ruelle.'],
          ['La route vers l’océan', 'Environ 190 km, deux heures et demie à trois heures pour chaque trajet. Vers la fin, on traverse les arganiers, qui ne poussent presque nulle part ailleurs qu’ici, dans le sud-ouest du Maroc. Puis l’Atlantique apparaît.'],
          ['Le port', 'Des barques bleues côte à côte, des filets par terre, des mouettes au-dessus du poisson. On y construit encore des bateaux en bois à la main.'],
          ['Les remparts', 'Vous marchez sur les murs au-dessus de la mer, à côté d’une rangée de vieux canons. C’est le meilleur endroit pour regarder les vagues.'],
          ['La médina', 'Des rues étroites, des murs blancs et des portes bleues. On y vend des tapis, des épices et des boîtes sculptées en bois de thuya, l’artisanat de la ville.'],
          ['Déjeuner, plage et retour', 'Le poisson grillé près du port est le déjeuner que la plupart des gens choisissent. La longue plage commence juste à côté de la ville. L’après-midi, nous vous ramenons à Marrakech.']
        ],
        know: ['Prenez une veste légère, même en été : le vent de la mer est fort.', 'En été, il y fait bien plus frais qu’à Marrakech : c’est une bonne excursion pour les jours de chaleur.', `C’est une longue journée en voiture. ${CHILD.fr}`, PRICE.fr]
      },
      es: {
        intro: 'Essaouira es una ciudad amurallada junto al Atlántico, construida en el siglo XVIII y llamada Mogador durante mucho tiempo. Su medina blanca y azul, sin coches, es Patrimonio Mundial de la UNESCO desde 2001. Se oyen el mar, las gaviotas y el viento.',
        steps: [
          ['Te recogemos', 'Es la más larga de las tres excursiones, así que salimos temprano. Vamos al lugar que escribiste en tu reserva, o a un punto de encuentro cercano si los coches no pueden entrar en tu calle.'],
          ['La carretera hacia el océano', 'Unos 190 km, entre dos horas y media y tres horas por trayecto. Casi al final se pasa entre arganes, árboles que apenas crecen en otro lugar del mundo que no sea este, el suroeste de Marruecos. Y entonces aparece el Atlántico.'],
          ['El puerto', 'Barcas azules una junto a otra, redes en el suelo y gaviotas sobre el pescado. Aquí todavía se construyen barcos de madera a mano.'],
          ['Las murallas', 'Caminas sobre los muros, por encima del mar, junto a una fila de cañones antiguos. Es el mejor sitio para mirar las olas.'],
          ['La medina', 'Calles estrechas, paredes blancas y puertas azules. Se venden alfombras, especias y cajas talladas en madera de tuya, la artesanía de la ciudad.'],
          ['Comida, playa y vuelta', 'El pescado a la parrilla cerca del puerto es la comida que elige casi todo el mundo. La larga playa empieza justo al lado de la ciudad. Por la tarde te llevamos de vuelta a Marrakech.']
        ],
        know: ['Trae una chaqueta ligera, incluso en verano: el viento del mar es fuerte.', 'En verano hace mucho más fresco que en Marrakech: es una buena excursión para los días de calor.', `Es un día largo en coche. ${CHILD.es}`, PRICE.es]
      }
    },

    evening: {
      pictures: ['evening', 'camelsRest', 'shadow', 'palms'],
      steps: ['lane', 'road', 'caravan', 'tagine', 'mint', 'dusk'],
      en: {
        title: 'The evening, step by step',
        intro: 'An afternoon and an evening in the stone desert, from the last sun to the stars. The car, the camels and the dinner are one price, so there is nothing else to arrange.',
        steps: [
          ['We pick you up', 'In the afternoon we come to the place you wrote in your booking, or to a meeting point near it if cars cannot enter your lane.'],
          ROAD.en,
          ['Camels at sunset', 'A slow ride over the hills while the light turns gold and then red. Someone walks in front and leads the camels.'],
          ['Dinner in the desert', 'A Moroccan dinner, far from the city. Is there something you do not eat? Write it to us on WhatsApp before the day.'],
          ['Tea under the stars', 'There are few lamps out here, so on a clear night you see many stars. A glass of hot mint tea goes well with that.'],
          ['The way back', '45 minutes to an hour on the road, and you are back where we picked you up.']
        ],
        know: [WARM.en, SHOES.en, 'The hour of the sunset changes with the season: about 6:30 PM in December, 8:40 PM in June. We confirm the hour of departure with you on WhatsApp.', CHILD.en]
      },
      fr: {
        title: 'La soirée, étape par étape',
        intro: 'Une fin d’après-midi et une soirée dans le désert de pierre, des derniers rayons aux étoiles. La voiture, les dromadaires et le dîner sont en un seul prix : vous n’avez rien d’autre à organiser.',
        steps: [
          ['Nous venons vous chercher', 'L’après-midi, nous venons à l’endroit que vous avez écrit dans votre réservation, ou à un point de rendez-vous tout près si les voitures n’entrent pas dans votre ruelle.'],
          ROAD.fr,
          ['Dromadaires au coucher du soleil', 'Une promenade lente sur les collines pendant que la lumière devient dorée, puis rouge. Quelqu’un marche devant et mène les dromadaires.'],
          ['Dîner dans le désert', 'Un dîner marocain, loin de la ville. Il y a quelque chose que vous ne mangez pas ? Écrivez-le-nous sur WhatsApp avant le jour.'],
          ['Le thé sous les étoiles', 'Il y a peu de lumières ici : par nuit claire, on voit beaucoup d’étoiles. Un verre de thé à la menthe bien chaud va très bien avec.'],
          ['Le retour', 'De 45 minutes à une heure de route, et vous êtes de nouveau là où nous sommes venus vous chercher.']
        ],
        know: [WARM.fr, SHOES.fr, 'L’heure du coucher du soleil change avec la saison : vers 6:30 PM en décembre, 8:40 PM en juin. Nous confirmons l’heure du départ avec vous sur WhatsApp.', CHILD.fr]
      },
      es: {
        title: 'La tarde, paso a paso',
        intro: 'Una tarde y una noche en el desierto de piedra, desde el último sol hasta las estrellas. El coche, los camellos y la cena van en un solo precio: no tienes que organizar nada más.',
        steps: [
          ['Te recogemos', 'Por la tarde vamos al lugar que escribiste en tu reserva, o a un punto de encuentro cercano si los coches no pueden entrar en tu calle.'],
          ROAD.es,
          ['Camellos al atardecer', 'Un paseo lento por las colinas mientras la luz se vuelve dorada y luego roja. Alguien va delante a pie y guía a los camellos.'],
          ['Cena en el desierto', 'Una cena marroquí, lejos de la ciudad. ¿Hay algo que no comes? Escríbenoslo por WhatsApp antes del día.'],
          ['Té bajo las estrellas', 'Aquí hay pocas luces: en una noche clara se ven muchas estrellas. Un vaso de té de menta caliente va muy bien con eso.'],
          ['La vuelta', 'Entre 45 minutos y una hora de carretera, y estás de nuevo donde te recogimos.']
        ],
        know: [WARM.es, SHOES.es, 'La hora de la puesta de sol cambia con la estación: hacia las 6:30 PM en diciembre y las 8:40 PM en junio. Te confirmamos la hora de salida por WhatsApp.', CHILD.es]
      }
    },

    three: {
      pictures: ['camelsRest', 'river', 'boats', 'evening', 'snow', 'door'],
      steps: ['horse', 'setti', 'ramparts'],
      en: {
        title: 'Three days, one after the other or not',
        intro: 'The desert, the mountains and the ocean: three different days out of Marrakech in one price. The three days do not have to follow each other.',
        steps: [
          ['Agafay Desert', 'A half day, 40 km away. Bare stone hills, a camel ride and mint tea, with the High Atlas behind.'],
          ['Ourika Valley', 'A full day, 60 km away. The river, the villages of red earth, lunch by the water and the walk to the waterfalls.'],
          ['Essaouira', 'A full day, 190 km away. The port with its blue boats, the ramparts above the sea and the white and blue old town.']
        ],
        know: ['Here you choose the day of the first trip. We agree the other two with you on WhatsApp.', 'To see each day step by step, press Details under Agafay, Ourika or Essaouira.', PRICE.en]
      },
      fr: {
        title: 'Trois journées, à la suite ou non',
        intro: 'Le désert, la montagne et l’océan : trois journées différentes au départ de Marrakech, en un seul prix. Les trois jours n’ont pas besoin de se suivre.',
        steps: [
          ['Désert d’Agafay', 'Une demi-journée, à 40 km. Des collines de pierre nues, une promenade à dromadaire et du thé à la menthe, avec le Haut Atlas derrière.'],
          ['Vallée de l’Ourika', 'Une journée entière, à 60 km. La rivière, les villages de terre rouge, le déjeuner au bord de l’eau et la marche vers les cascades.'],
          ['Essaouira', 'Une journée entière, à 190 km. Le port et ses barques bleues, les remparts au-dessus de la mer et la médina blanche et bleue.']
        ],
        know: ['Ici, vous choisissez le jour de la première excursion. Nous fixons les deux autres avec vous sur WhatsApp.', 'Pour voir chaque journée étape par étape, appuyez sur Détails sous Agafay, Ourika ou Essaouira.', PRICE.fr]
      },
      es: {
        title: 'Tres días, seguidos o no',
        intro: 'El desierto, la montaña y el océano: tres días diferentes desde Marrakech en un solo precio. Los tres días no tienen que ser seguidos.',
        steps: [
          ['Desierto de Agafay', 'Medio día, a 40 km. Colinas de piedra desnudas, un paseo en camello y té de menta, con el Alto Atlas detrás.'],
          ['Valle de Ourika', 'Un día completo, a 60 km. El río, los pueblos de tierra roja, la comida junto al agua y el camino a las cascadas.'],
          ['Essaouira', 'Un día completo, a 190 km. El puerto con sus barcas azules, las murallas sobre el mar y la medina blanca y azul.']
        ],
        know: ['Aquí eliges el día de la primera excursión. Las otras dos las acordamos contigo por WhatsApp.', 'Para ver cada día paso a paso, pulsa Detalles bajo Agafay, Ourika o Essaouira.', PRICE.es]
      }
    }
  };
})();

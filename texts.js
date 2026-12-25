/* The words of the page in its three languages. Names, prices and pictures are in data.js. */
window.TEXTS = {
  en: {
    title: 'I am not a tourist guide: excursions, transport and handmade bags',
    skip: 'Skip to the excursions',
    trips: 'Excursions', rides: 'Transport', bags: 'Bags', packs: 'Excursion packages',
    pictures: 'Pictures', reviews: 'Reviews', questions: 'Questions', shop: 'Shop and location',
    menu: 'Menu', home: 'Home',
    language: 'Language', currency: 'Currency', main: 'Main',
    basketCount: 'Your basket: {n}',

    h1a: 'See Marrakech.', h1b: 'Carry a piece of it home.',
    intro: 'Excursions, transport and hand-\u2060stitched leather, from one family shop in the medina.',
    heroTrips: 'Book an excursion', heroBags: 'See the bags',
    heroAlt: 'Camels resting on the desert plain at the end of the day',

    tripsLead: 'Where do you want to go?',
    half: 'Half day', full: 'Full day',
    perPerson: 'per person',
    book: 'Book',
    details: 'Details', dayTitle: 'The day, step by step', knowTitle: 'Good to know',
    departs: 'Departure: {h}', bookNext: 'Next you choose the day, the hour and how many people you are.',

    packsLead: 'Several things in one price.',
    apart: '{p} if you book them one by one',
    eveningAlt: 'A line of camels against an orange evening sky',

    monthBefore: 'Month before', monthAfter: 'Month after',
    fullNote: 'Crossed-out days are full.', fullDay: 'full',
    needDay: 'Choose a day', needHour: 'Choose an hour', needBoth: 'Choose a day and an hour',
    needTime: 'Choose the time', needHalf: 'Choose AM or PM', late: 'This time has already passed today. Choose a later one.',
    hourWord: 'Hour', minuteWord: 'Minutes', minuteShort: 'Min', am: 'morning', pm: 'afternoon, evening',
    people: 'People', less: 'One less', more: 'One more',
    place: 'Where are you staying?', needPlace: 'Write where you are staying, or add your location.',
    who: 'Your full name', needWho: 'Write your name.',
    from: 'From', fromAsk: 'From: where are you?', needFrom: 'Write where you are, or add your location.',
    to: 'To', toAsk: 'To: where do you want to go?', needTo: 'Write where you want to go.',
    hint_place: 'Hotel or riad', hint_from: 'Hotel, riad, airport…', hint_to: 'Name of the place',
    spot: 'My location on Google Maps', spotWait: 'Looking for you…',
    spotDone: 'Your location is added.', spotSee: 'See it on Google Maps', spotRemove: 'Remove your location',
    spotFail: 'We could not get your location. Allow it on your phone, or write the name of the place.',
    add: 'Add to basket', added: 'Added',

    ridesLead: 'Where from, where to, and when?',
    ridePrice: 'We tell you the price on WhatsApp.',
    rideApart: 'Transport is not in this total: we tell you its price on WhatsApp.',

    bagsLead: 'Stitched by hand in our shop.',
    photoOf: '{name}, photo {n}',
    ownTitle: 'Your own bag',
    customText: 'Every hide is different, so no two bags are alike. Want another hide, size or strap? Tell us and we make it by hand, just for you.',
    customButton: 'Customize your bag',

    basket: 'Your basket', empty: 'Nothing here yet. Choose an excursion, a car or a bag.',
    person1: '1 person', personN: '{n} people',
    remove: 'Remove {name}', total: 'Total',
    shipping: 'Shipping is not included. We agree it with you on WhatsApp, depending on your country.',
    address: 'Shipping address, city and country',
    needAddress: 'Write the address for your bag.',
    order: 'Order on WhatsApp', pay: 'You agree the payment with us on WhatsApp.',
    twoOrders: 'Two orders: send both on WhatsApp.', tripsRides: 'Excursions and transport',
    sent: 'Your order is written in WhatsApp. Press send there.', next: 'Then come back here for the second one.',
    clear: 'Empty the basket',

    picturesLead: 'On the road and in the shop.',
    before: 'Previous', after: 'Next', close: 'Close', play: 'Play the video', open: 'Open: {name}',

    howTitle: 'How it works', gotIt: 'Got it',
    howEnd: 'Then open the basket, the circle at the bottom, and send your order on WhatsApp.',
    how: {
      trips: ['Press Details under the excursion you like.', 'Look at the pictures and read how the day goes.', 'Press Book at the end of the page.', 'Choose the day and the hour.', 'Write where you are staying and your name. Choose how many people you are.', 'Press Add to basket.'],
      packs: ['Press Details under the package you like.', 'Look at the pictures and read what is in it.', 'Press Book at the end of the page.', 'Choose the day and the hour.', 'Write where you are staying and your name. Choose how many people you are.', 'Press Add to basket.'],
      rides: ['From: write where you are, or press the Google Maps button.', 'To: write the name of the place you are going to.', 'Choose the day.', 'Choose the time: the hour, the minutes, then AM or PM.', 'Choose how many people.', 'Press Add to basket.'],
      bags: ['Press the small photos to see the bag up close.', 'Press Add to basket.', 'Want another hide, size or strap? Press Customize your bag and write to us.'],
      pictures: ['Slide the row to the left with your finger, or press the arrows.', 'Press a picture to see it large.', 'Press the triangle to play the film of our shop.'],
      questions: ['Press a question to read the answer.', 'Your question is not here? Write to us on WhatsApp: the buttons are in Shop and location.'],
      reviews: ['Press the stars: one is bad, five is very good.', 'Write how it was, and your name.', 'Press Send it on WhatsApp. Your review is written there: press send.'],
      shop: ['Press Open in Google Maps: it shows you the way to our shop.', 'Or write to us on WhatsApp: one button for excursions and transport, one for bags.']
    },

    faq: [
      ['How do I pay?', 'You don’t pay on this website. Your order opens in WhatsApp and we agree the payment with you there.'],
      ['When is my booking confirmed?', 'When we answer you on WhatsApp. In the calendar, the days that are already full are crossed out.'],
      ['Can you pick me up at my hotel?', 'Write the name of your hotel or riad when you book, or add your location on Google Maps. We confirm the meeting point and the time on WhatsApp.'],
      ['Can I change the day or cancel?', 'Write to us on WhatsApp as early as you can and we will look for another day with you.'],
      ['Do you send bags to other countries?', 'Yes, we ship to every country in the world. Shipping is not in the price of the bag: we agree it with you on WhatsApp, depending on your country.'],
      ['Will my bag look like the one in the picture?', 'Very close, but never the same. Every hide is different, so no two bags are exactly alike.']
    ],

    noReviews: 'No reviews here yet. Have you been out with us, or bought a bag? Yours will be the first.',
    stars: 'Your stars', starN: '{n} out of 5',
    howWasIt: 'How was it?', yourName: 'Your name',
    sendReview: 'Send it on WhatsApp', needReview: 'Choose your stars and write a few words.',

    shopText: 'We are a family leather shop in the old medina of Marrakech. We choose every hide ourselves and make each bag by hand, from the first cut to the last stitch.',
    shipAll: 'We ship to every country in the world.',
    shopAlt: 'The front of our leather shop, with bags and slippers on display',
    mapAlt: 'Satellite map showing our shop next to the Ben Youssef Madrasa',
    openMap: 'Open in Google Maps', write: 'Write to us on WhatsApp',

    credits: 'Photo credits', creditsText: 'From Flickr, cropped, under the licence',

    msgOrder: 'Hello, I would like to order:', msgBook: 'Hello, I would like to book:',
    msgDay: 'Day', msgFirstDay: 'Day of the first trip', msgHour: 'Time', msgPeople: 'People', msgPlace: 'Staying at',
    msgPrice: 'Price', msgQuantity: 'Quantity', msgBag: 'bag',
    msgPackage: 'package', msgShipping: 'Shipping is not included.', msgName: 'Name', msgAddress: 'Ship to',
    msgRidePrice: 'How much is the transport?',
    msgCustom: 'Hello, I want to customize a bag.',
    msgHello: 'Hello,',
    msgReview: 'Hello, here is my review:', msgStars: 'Stars'
  },

  fr: {
    title: 'I am not a tourist guide : excursions, transport et sacs faits main',
    skip: 'Aller aux excursions',
    trips: 'Excursions', rides: 'Transport', bags: 'Sacs', packs: 'Formules d’excursions',
    pictures: 'Photos', reviews: 'Avis', questions: 'Questions', shop: 'Boutique et adresse',
    menu: 'Menu', home: 'Accueil',
    language: 'Langue', currency: 'Monnaie', main: 'Principal',
    basketCount: 'Votre panier : {n}',

    h1a: 'Voyez Marrakech.', h1b: 'Emportez-en un morceau.',
    intro: 'Excursions, transport et cuir cousu main, par une boutique familiale de la médina.',
    heroTrips: 'Réserver une excursion', heroBags: 'Voir les sacs',
    heroAlt: 'Des dromadaires au repos dans la plaine désertique en fin de journée',

    tripsLead: 'Où voulez-vous aller ?',
    half: 'Demi-journée', full: 'Journée entière',
    perPerson: 'par personne',
    book: 'Réserver',
    details: 'Détails', dayTitle: 'La journée, étape par étape', knowTitle: 'Bon à savoir',
    departs: 'Départ : {h}', bookNext: 'Ensuite, vous choisissez le jour, l’heure et combien vous êtes.',

    packsLead: 'Plusieurs choses en un seul prix.',
    apart: '{p} si vous les réservez une par une',
    eveningAlt: 'Une file de dromadaires devant un ciel du soir orange',

    monthBefore: 'Mois précédent', monthAfter: 'Mois suivant',
    fullNote: 'Les jours barrés sont complets.', fullDay: 'complet',
    needDay: 'Choisissez un jour', needHour: 'Choisissez une heure', needBoth: 'Choisissez un jour et une heure',
    needTime: 'Choisissez l’heure', needHalf: 'Choisissez AM ou PM', late: 'Cette heure est déjà passée aujourd’hui. Choisissez-en une plus tard.',
    hourWord: 'Heure', minuteWord: 'Minutes', minuteShort: 'Min', am: 'matin', pm: 'après-midi, soir',
    people: 'Personnes', less: 'Une de moins', more: 'Une de plus',
    place: 'Où logez-vous ?', needPlace: 'Écrivez où vous logez ou ajoutez votre position.',
    who: 'Votre nom complet', needWho: 'Écrivez votre nom.',
    from: 'Départ', fromAsk: 'Départ : où êtes-vous ?', needFrom: 'Écrivez où vous êtes ou ajoutez votre position.',
    to: 'Arrivée', toAsk: 'Arrivée : où allez-vous ?', needTo: 'Écrivez où vous allez.',
    hint_place: 'Hôtel ou riad', hint_from: 'Hôtel, riad, aéroport…', hint_to: 'Nom du lieu',
    spot: 'Ma position sur Google Maps', spotWait: 'Nous vous cherchons…',
    spotDone: 'Votre position est ajoutée.', spotSee: 'La voir sur Google Maps', spotRemove: 'Retirer votre position',
    spotFail: 'Nous n’avons pas pu obtenir votre position. Autorisez-la sur votre téléphone ou écrivez le nom du lieu.',
    add: 'Ajouter au panier', added: 'Ajouté',

    ridesLead: 'D’où, vers où, et quand ?',
    ridePrice: 'Nous vous donnons le prix sur WhatsApp.',
    rideApart: 'Le transport n’est pas dans ce total : nous vous donnons son prix sur WhatsApp.',

    bagsLead: 'Cousus main dans notre boutique.',
    photoOf: '{name}, photo {n}',
    ownTitle: 'Un sac rien qu’à vous',
    customText: 'Chaque peau est différente, il n’y a pas deux sacs pareils. Envie d’une autre peau, taille ou anse ? Dites-le-nous et nous le faisons à la main, rien que pour vous.',
    customButton: 'Personnaliser votre sac',

    basket: 'Votre panier', empty: 'Rien pour l’instant. Choisissez une excursion, une voiture ou un sac.',
    person1: '1 personne', personN: '{n} personnes',
    remove: 'Retirer {name}', total: 'Total',
    shipping: 'La livraison n’est pas comprise. Nous en convenons avec vous sur WhatsApp, selon votre pays.',
    address: 'Adresse de livraison, ville et pays',
    needAddress: 'Écrivez l’adresse pour votre sac.',
    order: 'Commander sur WhatsApp', pay: 'Le paiement se convient avec nous sur WhatsApp.',
    twoOrders: 'Deux commandes : envoyez les deux sur WhatsApp.', tripsRides: 'Excursions et transport',
    sent: 'Votre commande est écrite dans WhatsApp. Appuyez là-bas sur envoyer.', next: 'Revenez ensuite ici pour la deuxième.',
    clear: 'Vider le panier',

    picturesLead: 'Sur la route et à la boutique.',
    before: 'Précédente', after: 'Suivante', close: 'Fermer', play: 'Lire la vidéo', open: 'Ouvrir : {name}',

    howTitle: 'Comment faire', gotIt: 'C’est compris',
    howEnd: 'Ensuite, ouvrez le panier, le cercle en bas, et envoyez votre commande sur WhatsApp.',
    how: {
      trips: ['Appuyez sur Détails sous l’excursion qui vous plaît.', 'Regardez les photos et lisez comment se passe la journée.', 'Appuyez sur Réserver à la fin de la page.', 'Choisissez le jour et l’heure.', 'Écrivez où vous logez et votre nom. Choisissez combien vous êtes.', 'Appuyez sur Ajouter au panier.'],
      packs: ['Appuyez sur Détails sous la formule qui vous plaît.', 'Regardez les photos et lisez ce qu’elle contient.', 'Appuyez sur Réserver à la fin de la page.', 'Choisissez le jour et l’heure.', 'Écrivez où vous logez et votre nom. Choisissez combien vous êtes.', 'Appuyez sur Ajouter au panier.'],
      rides: ['Départ : écrivez où vous êtes ou appuyez sur le bouton Google Maps.', 'Arrivée : écrivez le nom du lieu où vous allez.', 'Choisissez le jour.', 'Choisissez l’heure : l’heure, les minutes, puis AM ou PM.', 'Choisissez combien vous êtes.', 'Appuyez sur Ajouter au panier.'],
      bags: ['Appuyez sur les petites photos pour voir le sac de près.', 'Appuyez sur Ajouter au panier.', 'Envie d’une autre peau, taille ou anse ? Appuyez sur Personnaliser votre sac et écrivez-nous.'],
      pictures: ['Faites glisser la rangée vers la gauche avec le doigt, ou appuyez sur les flèches.', 'Appuyez sur une photo pour la voir en grand.', 'Appuyez sur le triangle pour voir le film de notre boutique.'],
      questions: ['Appuyez sur une question pour lire la réponse.', 'Votre question n’y est pas ? Écrivez-nous sur WhatsApp : les boutons sont dans Boutique et adresse.'],
      reviews: ['Appuyez sur les étoiles : une, c’est mauvais ; cinq, c’est très bien.', 'Écrivez comment c’était, et votre nom.', 'Appuyez sur Envoyer sur WhatsApp. Votre avis y est écrit : appuyez sur envoyer.'],
      shop: ['Appuyez sur Ouvrir dans Google Maps : le chemin vers notre boutique s’affiche.', 'Ou écrivez-nous sur WhatsApp : un bouton pour les excursions et le transport, un autre pour les sacs.']
    },

    faq: [
      ['Comment payer ?', 'Vous ne payez pas sur ce site. Votre commande s’ouvre dans WhatsApp et nous convenons du paiement avec vous là-bas.'],
      ['Quand ma réservation est-elle confirmée ?', 'Quand nous vous répondons sur WhatsApp. Dans le calendrier, les jours déjà complets sont barrés.'],
      ['Venez-vous me chercher à l’hôtel ?', 'Écrivez le nom de votre hôtel ou riad en réservant, ou ajoutez votre position sur Google Maps. Nous confirmons le lieu et l’heure du rendez-vous sur WhatsApp.'],
      ['Puis-je changer de jour ou annuler ?', 'Écrivez-nous sur WhatsApp le plus tôt possible et nous chercherons un autre jour avec vous.'],
      ['Envoyez-vous les sacs à l’étranger ?', 'Oui, nous livrons dans tous les pays du monde. La livraison n’est pas comprise dans le prix du sac : nous en convenons avec vous sur WhatsApp, selon votre pays.'],
      ['Mon sac sera-t-il comme sur la photo ?', 'Très proche, mais jamais identique. Chaque peau est différente, il n’y a donc pas deux sacs pareils.']
    ],

    noReviews: 'Pas encore d’avis ici. Vous êtes parti avec nous, ou vous avez acheté un sac ? Le vôtre sera le premier.',
    stars: 'Vos étoiles', starN: '{n} sur 5',
    howWasIt: 'Comment était-ce ?', yourName: 'Votre nom',
    sendReview: 'Envoyer sur WhatsApp', needReview: 'Choisissez vos étoiles et écrivez quelques mots.',

    shopText: 'Nous sommes une boutique de cuir familiale dans l’ancienne médina de Marrakech. Nous choisissons chaque peau nous-mêmes et faisons chaque sac à la main, de la première coupe au dernier point.',
    shipAll: 'Nous livrons dans tous les pays du monde.',
    shopAlt: 'La devanture de notre boutique de cuir, avec des sacs et des babouches',
    mapAlt: 'Vue satellite de notre boutique, à côté de la médersa Ben Youssef',
    openMap: 'Ouvrir dans Google Maps', write: 'Écrivez-nous sur WhatsApp',

    credits: 'Crédits photo', creditsText: 'De Flickr, recadrées, sous licence',

    msgOrder: 'Bonjour, je voudrais commander :', msgBook: 'Bonjour, je voudrais réserver :',
    msgDay: 'Jour', msgFirstDay: 'Jour de la première excursion', msgHour: 'Heure', msgPeople: 'Personnes', msgPlace: 'Logement',
    msgPrice: 'Prix', msgQuantity: 'Quantité', msgBag: 'sac',
    msgPackage: 'formule', msgShipping: 'La livraison n’est pas comprise.', msgName: 'Nom', msgAddress: 'Livrer à',
    msgRidePrice: 'Quel est le prix du transport ?',
    msgCustom: 'Bonjour, je voudrais personnaliser un sac.',
    msgHello: 'Bonjour,',
    msgReview: 'Bonjour, voici mon avis :', msgStars: 'Étoiles'
  },

  es: {
    title: 'I am not a tourist guide: excursiones, transporte y bolsos hechos a mano',
    skip: 'Ir a las excursiones',
    trips: 'Excursiones', rides: 'Transporte', bags: 'Bolsos', packs: 'Paquetes de excursiones',
    pictures: 'Fotos', reviews: 'Opiniones', questions: 'Preguntas', shop: 'Tienda y ubicación',
    menu: 'Menú', home: 'Inicio',
    language: 'Idioma', currency: 'Moneda', main: 'Principal',
    basketCount: 'Tu cesta: {n}',

    h1a: 'Conoce Marrakech.', h1b: 'Llévate un trozo a casa.',
    intro: 'Excursiones, transporte y cuero cosido a mano, de una tienda familiar de la medina.',
    heroTrips: 'Reservar una excursión', heroBags: 'Ver los bolsos',
    heroAlt: 'Camellos descansando en la llanura desértica al final del día',

    tripsLead: '¿Adónde quieres ir?',
    half: 'Medio día', full: 'Día completo',
    perPerson: 'por persona',
    book: 'Reservar',
    details: 'Detalles', dayTitle: 'El día, paso a paso', knowTitle: 'Conviene saber',
    departs: 'Salida: {h}', bookNext: 'Después eliges el día, la hora y cuántas personas sois.',

    packsLead: 'Varias cosas en un solo precio.',
    apart: '{p} si las reservas una por una',
    eveningAlt: 'Una fila de camellos ante un cielo naranja al atardecer',

    monthBefore: 'Mes anterior', monthAfter: 'Mes siguiente',
    fullNote: 'Los días tachados están llenos.', fullDay: 'lleno',
    needDay: 'Elige un día', needHour: 'Elige una hora', needBoth: 'Elige un día y una hora',
    needTime: 'Elige la hora', needHalf: 'Elige AM o PM', late: 'Esa hora ya ha pasado hoy. Elige una más tarde.',
    hourWord: 'Hora', minuteWord: 'Minutos', minuteShort: 'Min', am: 'mañana', pm: 'tarde, noche',
    people: 'Personas', less: 'Una menos', more: 'Una más',
    place: '¿Dónde te alojas?', needPlace: 'Escribe dónde te alojas o añade tu ubicación.',
    who: 'Tu nombre completo', needWho: 'Escribe tu nombre.',
    from: 'Desde', fromAsk: 'Desde: ¿dónde estás?', needFrom: 'Escribe dónde estás o añade tu ubicación.',
    to: 'Hasta', toAsk: 'Hasta: ¿adónde vas?', needTo: 'Escribe adónde vas.',
    hint_place: 'Hotel o riad', hint_from: 'Hotel, riad, aeropuerto…', hint_to: 'Nombre del lugar',
    spot: 'Mi ubicación en Google Maps', spotWait: 'Buscándote…',
    spotDone: 'Tu ubicación está añadida.', spotSee: 'Verla en Google Maps', spotRemove: 'Quitar tu ubicación',
    spotFail: 'No hemos podido obtener tu ubicación. Permítela en tu teléfono o escribe el nombre del lugar.',
    add: 'Añadir a la cesta', added: 'Añadido',

    ridesLead: '¿Desde dónde, hasta dónde y cuándo?',
    ridePrice: 'Te decimos el precio por WhatsApp.',
    rideApart: 'El transporte no está en este total: te decimos su precio por WhatsApp.',

    bagsLead: 'Cosidos a mano en nuestra tienda.',
    photoOf: '{name}, foto {n}',
    ownTitle: 'Tu propio bolso',
    customText: 'Cada piel es distinta, no hay dos bolsos iguales. ¿Quieres otra piel, tamaño o asa? Dínoslo y lo hacemos a mano, solo para ti.',
    customButton: 'Personaliza tu bolso',

    basket: 'Tu cesta', empty: 'Aún no hay nada. Elige una excursión, un coche o un bolso.',
    person1: '1 persona', personN: '{n} personas',
    remove: 'Quitar {name}', total: 'Total',
    shipping: 'El envío no está incluido. Lo acordamos contigo por WhatsApp, según tu país.',
    address: 'Dirección de envío, ciudad y país',
    needAddress: 'Escribe la dirección para tu bolso.',
    order: 'Pedir por WhatsApp', pay: 'El pago lo acuerdas con nosotros por WhatsApp.',
    twoOrders: 'Dos pedidos: envía los dos por WhatsApp.', tripsRides: 'Excursiones y transporte',
    sent: 'Tu pedido está escrito en WhatsApp. Pulsa enviar allí.', next: 'Después vuelve aquí para el segundo.',
    clear: 'Vaciar la cesta',

    picturesLead: 'En la ruta y en la tienda.',
    before: 'Anterior', after: 'Siguiente', close: 'Cerrar', play: 'Ver el vídeo', open: 'Abrir: {name}',

    howTitle: 'Cómo funciona', gotIt: 'Entendido',
    howEnd: 'Después abre la cesta, el círculo de abajo, y envía tu pedido por WhatsApp.',
    how: {
      trips: ['Pulsa Detalles bajo la excursión que te guste.', 'Mira las fotos y lee cómo es el día.', 'Pulsa Reservar al final de la página.', 'Elige el día y la hora.', 'Escribe dónde te alojas y tu nombre. Elige cuántas personas sois.', 'Pulsa Añadir a la cesta.'],
      packs: ['Pulsa Detalles bajo el paquete que te guste.', 'Mira las fotos y lee qué incluye.', 'Pulsa Reservar al final de la página.', 'Elige el día y la hora.', 'Escribe dónde te alojas y tu nombre. Elige cuántas personas sois.', 'Pulsa Añadir a la cesta.'],
      rides: ['Desde: escribe dónde estás o pulsa el botón de Google Maps.', 'Hasta: escribe el nombre del lugar adonde vas.', 'Elige el día.', 'Elige la hora: la hora, los minutos y luego AM o PM.', 'Elige cuántas personas sois.', 'Pulsa Añadir a la cesta.'],
      bags: ['Pulsa las fotos pequeñas para ver el bolso de cerca.', 'Pulsa Añadir a la cesta.', '¿Quieres otra piel, tamaño o asa? Pulsa Personaliza tu bolso y escríbenos.'],
      pictures: ['Desliza la fila hacia la izquierda con el dedo, o pulsa las flechas.', 'Pulsa una foto para verla en grande.', 'Pulsa el triángulo para ver el vídeo de nuestra tienda.'],
      questions: ['Pulsa una pregunta para leer la respuesta.', '¿Tu pregunta no está? Escríbenos por WhatsApp: los botones están en Tienda y ubicación.'],
      reviews: ['Pulsa las estrellas: una es mal, cinco es muy bien.', 'Escribe qué tal fue, y tu nombre.', 'Pulsa Enviar por WhatsApp. Tu opinión está escrita allí: pulsa enviar.'],
      shop: ['Pulsa Abrir en Google Maps: te enseña el camino a nuestra tienda.', 'O escríbenos por WhatsApp: un botón para excursiones y transporte, otro para bolsos.']
    },

    faq: [
      ['¿Cómo pago?', 'En esta web no se paga. Tu pedido se abre en WhatsApp y allí acordamos el pago contigo.'],
      ['¿Cuándo está confirmada mi reserva?', 'Cuando te respondemos por WhatsApp. En el calendario, los días que ya están llenos aparecen tachados.'],
      ['¿Me recogéis en el hotel?', 'Escribe el nombre de tu hotel o riad al reservar, o añade tu ubicación en Google Maps. Confirmamos el lugar y la hora por WhatsApp.'],
      ['¿Puedo cambiar el día o cancelar?', 'Escríbenos por WhatsApp lo antes posible y buscamos otro día contigo.'],
      ['¿Enviáis bolsos a otros países?', 'Sí, enviamos a todos los países del mundo. El envío no está en el precio del bolso: lo acordamos contigo por WhatsApp, según tu país.'],
      ['¿Mi bolso será como el de la foto?', 'Muy parecido, pero nunca igual. Cada piel es distinta, así que no hay dos bolsos iguales.']
    ],

    noReviews: 'Aún no hay opiniones aquí. ¿Has venido con nosotros o has comprado un bolso? La tuya será la primera.',
    stars: 'Tus estrellas', starN: '{n} de 5',
    howWasIt: '¿Qué tal fue?', yourName: 'Tu nombre',
    sendReview: 'Enviar por WhatsApp', needReview: 'Elige tus estrellas y escribe unas palabras.',

    shopText: 'Somos una tienda de cuero familiar en la antigua medina de Marrakech. Elegimos cada piel nosotros mismos y hacemos cada bolso a mano, del primer corte a la última puntada.',
    shipAll: 'Enviamos a todos los países del mundo.',
    shopAlt: 'La fachada de nuestra tienda de cuero, con bolsos y babuchas',
    mapAlt: 'Mapa de satélite con nuestra tienda junto a la madrasa Ben Youssef',
    openMap: 'Abrir en Google Maps', write: 'Escríbenos por WhatsApp',

    credits: 'Créditos de las fotos', creditsText: 'De Flickr, recortadas, con licencia',

    msgOrder: 'Hola, quiero pedir:', msgBook: 'Hola, quiero reservar:',
    msgDay: 'Día', msgFirstDay: 'Día de la primera excursión', msgHour: 'Hora', msgPeople: 'Personas', msgPlace: 'Alojamiento',
    msgPrice: 'Precio', msgQuantity: 'Cantidad', msgBag: 'bolso',
    msgPackage: 'paquete', msgShipping: 'El envío no está incluido.', msgName: 'Nombre', msgAddress: 'Enviar a',
    msgRidePrice: '¿Cuánto cuesta el transporte?',
    msgCustom: 'Hola, quiero personalizar un bolso.',
    msgHello: 'Hola,',
    msgReview: 'Hola, esta es mi opinión:', msgStars: 'Estrellas'
  }
};

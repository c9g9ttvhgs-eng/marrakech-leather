/*
  Everything the shop may want to change is in this file:
  WhatsApp numbers, prices, hours, full days, trips, cars, packages, bags,
  reviews and pictures.

  PRICES are written by hand, one for each currency. They do not follow
  the exchange rate.

  FULL DAYS are written year-month-day, for example '2027-01-16'.

  EXAMPLES: the prices of trips, cars and packages, the hours, the
  distances and the full days are examples until the shop gives its own.
  The two bag prices in euros are the real ones.
*/
window.SHOP = {
  // The first line of every message that arrives in WhatsApp.
  messageName: "I'm not a tourist guide",

  // Where the orders arrive. Country code first, no + and no spaces.
  // Bags are one order, excursions with transport another. A visitor who
  // takes both gets two buttons and sends two messages.
  whatsapp: {
    bags: '212617233240', // also questions and reviews
    trips: '212684249704' // excursions, packages and transport
  },
  phone: '+212 617 233 240', // the number shown at the foot of the page
  map: 'https://maps.app.goo.gl/QsNMcAPnP3YWEUnH9',

  // The currency each language opens with. The visitor can change it.
  firstCurrency: { en: 'GBP', fr: 'EUR', es: 'EUR' },

  // 1 = tomorrow is the first day that can be booked.
  daysAhead: 1,

  // Days when nothing can be booked. They are crossed out in the calendar.
  // For one trip only, write the days in its own fullDays.
  fullDays: ['2026-12-27', '2026-12-31', '2027-01-02', '2027-01-03', '2027-01-09',
    '2027-01-16', '2027-01-17', '2027-01-23', '2027-01-30', '2027-02-06', '2027-02-14'],

  // Price for one person. photo stands on the card, photos beside the calendar.
  trips: [
    {
      id: 'agafay',
      photo: 'img/trips/agafay.webp',
      photos: ['img/trips/g-shadow.webp'],
      price: { EUR: 100, USD: 100, GBP: 100, MAD: 1000 },
      length: 'half', km: 40,
      hours: ['09:00', '14:00', '17:00'],
      fullDays: [],
      name: { en: 'Agafay Desert', fr: 'Désert d’Agafay', es: 'Desierto de Agafay' },
      line: {
        en: 'Camels and sunset on the stone plateau.',
        fr: 'Dromadaires et coucher de soleil sur le plateau de pierre.',
        es: 'Camellos y puesta de sol en la meseta de piedra.'
      },
      alt: {
        en: 'A camel and its long shadow in evening light',
        fr: 'Un dromadaire et son ombre allongée dans la lumière du soir',
        es: 'Un camello y su larga sombra con la luz de la tarde'
      }
    },
    {
      id: 'ourika',
      photo: 'img/trips/ourika.webp',
      photos: ['img/trips/g-river.webp'],
      price: { EUR: 70, USD: 70, GBP: 70, MAD: 700 },
      length: 'full', km: 60,
      hours: ['08:30', '10:00'],
      fullDays: [],
      name: { en: 'Ourika Valley', fr: 'Vallée de l’Ourika', es: 'Valle de Ourika' },
      line: {
        en: 'A river walk at the foot of the High Atlas.',
        fr: 'Une marche au bord de la rivière, au pied du Haut Atlas.',
        es: 'Un paseo junto al río, al pie del Alto Atlas.'
      },
      alt: {
        en: 'The Ourika river between green mountains',
        fr: 'La rivière Ourika entre des montagnes vertes',
        es: 'El río Ourika entre montañas verdes'
      }
    },
    {
      id: 'essaouira',
      photo: 'img/trips/essaouira.webp',
      price: { EUR: 90, USD: 90, GBP: 90, MAD: 900 },
      length: 'full', km: 190,
      hours: ['07:30', '08:30'],
      fullDays: [],
      name: { en: 'Essaouira', fr: 'Essaouira', es: 'Essaouira' },
      line: {
        en: 'Blue boats, ramparts and Atlantic wind.',
        fr: 'Barques bleues, remparts et vent de l’Atlantique.',
        es: 'Barcas azules, murallas y viento del Atlántico.'
      },
      alt: {
        en: 'Blue fishing boats in the port of Essaouira',
        fr: 'Des barques bleues dans le port d’Essaouira',
        es: 'Barcas azules en el puerto de Essaouira'
      }
    }
  ],

  // Price for one person. With trips: [...], the page also shows what those
  // trips cost when they are booked one by one.
  packages: [
    {
      id: 'evening',
      price: { EUR: 130, USD: 130, GBP: 130, MAD: 1300 },
      hours: ['16:00'],
      fullDays: [],
      photos: ['img/trips/g-shadow.webp'],
      name: { en: 'Agafay evening', fr: 'Soirée à Agafay', es: 'Atardecer en Agafay' },
      line: {
        en: 'Car there and back, camels at sunset and dinner in the desert.',
        fr: 'Voiture aller-retour, dromadaires au coucher du soleil et dîner dans le désert.',
        es: 'Coche de ida y vuelta, camellos al atardecer y cena en el desierto.'
      }
    },
    {
      id: 'three',
      price: { EUR: 230, USD: 230, GBP: 230, MAD: 2300 },
      trips: ['agafay', 'ourika', 'essaouira'],
      hours: ['08:30', '09:00'],
      fullDays: [],
      photos: ['img/trips/agafay.webp', 'img/trips/ourika.webp', 'img/trips/essaouira.webp'],
      name: { en: 'All three trips', fr: 'Les trois excursions', es: 'Las tres excursiones' },
      line: {
        en: 'Agafay, Ourika and Essaouira, each on the day you like.',
        fr: 'Agafay, Ourika et Essaouira, chacune le jour de votre choix.',
        es: 'Agafay, Ourika y Essaouira, cada una el día que quieras.'
      },
      note: {
        en: 'Choose the day of the first trip. We agree the other two on WhatsApp.',
        fr: 'Choisissez le jour de la première excursion. Nous fixons les deux autres sur WhatsApp.',
        es: 'Elige el día de la primera excursión. Las otras dos las acordamos por WhatsApp.'
      }
    }
  ],

  // Price for the whole car. The visitor always writes where they are and where
  // they want to go. from and to choose the example shown in those two places:
  // 'airport', 'hotel' or 'there'.
  maxPeopleInCar: 6,
  rides: [
    {
      id: 'airport',
      price: { EUR: 15, USD: 15, GBP: 15, MAD: 150 },
      from: 'airport', to: 'hotel',
      name: { en: 'Airport to the medina', fr: 'De l’aéroport à la médina', es: 'Del aeropuerto a la medina' }
    },
    {
      id: 'to-agafay',
      price: { EUR: 40, USD: 40, GBP: 40, MAD: 400 },
      from: 'hotel', to: 'there',
      name: { en: 'Marrakech to Agafay', fr: 'De Marrakech à Agafay', es: 'De Marrakech a Agafay' }
    },
    {
      id: 'to-ourika',
      price: { EUR: 50, USD: 50, GBP: 50, MAD: 500 },
      from: 'hotel', to: 'there',
      name: { en: 'Marrakech to Ourika', fr: 'De Marrakech à l’Ourika', es: 'De Marrakech a Ourika' }
    },
    {
      id: 'to-essaouira',
      price: { EUR: 120, USD: 120, GBP: 120, MAD: 1200 },
      from: 'hotel', to: 'there',
      name: { en: 'Marrakech to Essaouira', fr: 'De Marrakech à Essaouira', es: 'De Marrakech a Essaouira' }
    }
  ],

  // The first photo is a cut-out (cut: true) shown on the sand colour.
  bags: [
    {
      id: 'shaggy',
      price: { EUR: 120, USD: 120, GBP: 120, MAD: 1200 },
      name: 'Shaggy',
      line: {
        en: 'Long hair, buckle strap, turn-lock flap.',
        fr: 'Poil long, anse à boucle, rabat à fermoir tournant.',
        es: 'Pelo largo, asa con hebilla, solapa con cierre giratorio.'
      },
      photos: [
        { src: 'img/bags/shaggy.webp', cut: true },
        { src: 'img/bags/shaggy-hand.webp' },
        { src: 'img/bags/lock.webp' },
        { src: 'img/bags/buckle.webp' }
      ]
    },
    {
      id: 'sleek',
      price: { EUR: 100, USD: 100, GBP: 100, MAD: 1000 },
      name: 'Sleek',
      line: {
        en: 'Short hair, suede inside, stitched strap.',
        fr: 'Poil court, intérieur en daim, anse cousue.',
        es: 'Pelo corto, interior de ante, asa cosida.'
      },
      photos: [
        { src: 'img/bags/sleek.webp', cut: true },
        { src: 'img/bags/sleek-hand.webp' },
        { src: 'img/bags/stitch.webp' }
      ]
    }
  ],

  // Real reviews only. One line for each, for example:
  // { name: 'Name', from: 'City', stars: 5, text: 'What the person wrote.' },
  reviews: [],

  // w and h are the picture's own width and height.
  gallery: [
    {
      video: 'hero.mp4', src: 'hero-poster.jpg', w: 720, h: 1280,
      text: { en: 'The hides and leathers in our shop', fr: 'Les peaux et les cuirs de notre boutique', es: 'Las pieles y los cueros de nuestra tienda' }
    },
    {
      src: 'img/trips/hero.webp', w: 1600, h: 900,
      text: { en: 'Camels at the end of the day', fr: 'Dromadaires en fin de journée', es: 'Camellos al final del día' }
    },
    {
      src: 'img/trips/g-river.webp', w: 734, h: 1100,
      text: { en: 'The Ourika river', fr: 'La rivière Ourika', es: 'El río Ourika' }
    },
    {
      src: 'img/trips/g-horse.webp', w: 1024, h: 768,
      text: { en: 'A horse at rest in Agafay', fr: 'Un cheval au repos à Agafay', es: 'Un caballo descansando en Agafay' }
    },
    {
      src: 'img/trips/g-square.webp', w: 683, h: 1024,
      text: { en: 'Jemaa el-Fna square', fr: 'La place Jemaa el-Fna', es: 'La plaza de Jemaa el-Fna' }
    },
    {
      src: 'img/trips/g-boats.webp', w: 1638, h: 786,
      text: { en: 'The port of Essaouira', fr: 'Le port d’Essaouira', es: 'El puerto de Essaouira' }
    },
    {
      src: 'img/trips/g-shadow.webp', w: 734, h: 1100,
      text: { en: 'A long evening shadow', fr: 'Une longue ombre du soir', es: 'Una larga sombra de la tarde' }
    },
    {
      src: 'img/trips/g-ramparts.webp', w: 1024, h: 683,
      text: { en: 'The ramparts of Essaouira', fr: 'Les remparts d’Essaouira', es: 'Las murallas de Essaouira' }
    }
  ],

  // Photos that are not ours. Their licence asks for the name and the link.
  credits: [
    ['Martin Garrido', 'https://www.flickr.com/photos/martingarri/19702336718'],
    ['Martin Garrido', 'https://www.flickr.com/photos/martingarri/19895385151'],
    ['Montse PB', 'https://www.flickr.com/photos/montseprats/5342260674'],
    ['Martin Hesketh', 'https://www.flickr.com/photos/martinhesketh/16146733127'],
    ['Frontierofficial', 'https://www.flickr.com/photos/frontierofficial/17057642392'],
    ['Mark Hillary', 'https://www.flickr.com/photos/markhillary/4141692568'],
    ['Wrote', 'https://www.flickr.com/photos/wrote/2624444518'],
    ['yeowatzup', 'https://www.flickr.com/photos/yeowatzup/8141936828']
  ]
};

// Configuração central do site. Factos e fontes: docs/BUSINESS_RESEARCH.md
export const site = {
  name: 'Balibó Fort Hotel',
  // Domínio usado em canonical, Open Graph, sitemap e dados estruturados (um único valor a alterar).
  url: 'https://baliboforthotel.com',
  bookingUrl: 'https://book-directonline.com/properties/baliboforthoteldirect2',
  phone: '+670 7777 4845',
  phoneHref: 'tel:+67077774845',
  email: 'reservation@baliboforthotel.com',
  facebook: 'https://www.facebook.com/balibofort/',
  instagram: 'https://www.instagram.com/balibo.fort.hotel/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Balibo%20Fort%20Hotel%2C%20Bobonaro%2C%20Timor-Leste',
  languages: [{ code: 'en', prefix: '', locale: 'en_GB', enabled: true }],
  ogImage: '/assets/img/og-default.jpg',
  // Pedidos por email já com as perguntas necessárias (não há formulários: nada é enviado sem o visitante carregar em "enviar").
  mails: {
    room: { subject: 'Room enquiry', body: 'Arrival date:\nNights:\nGuests:\nOne large bed or two singles:\nQuestions:\n' },
    table: { subject: 'Table reservation', body: 'Date:\nTime:\nNumber of people:\nDietary needs:\nPhone number:\n' },
    event: { subject: 'Event enquiry', body: 'Type of event:\nDate:\nNumber of people:\nIndoors or gardens:\nCatering or rooms needed:\nPhone number:\n' },
  },
};

// path = URL de saída. file = src/content/<lang>/<file>.html. nav = texto no menu.
export const pages = [
  { id: 'home', file: 'home', path: '/', nav: 'Home', priority: 1.0, scripts: ['intro'], over: true,
    title: 'Hotel and Restaurant in Balibo, Timor-Leste | Balibó Fort Hotel',
    description: 'Balibó Fort Hotel has eight rooms, a restaurant and a pool inside the walls of a centuries-old Portuguese fort in Balibo, about 2h30 west of Dili.' },
  { id: 'rooms-and-stay', file: 'rooms-and-stay', path: '/rooms-and-stay/', nav: 'Rooms', priority: 0.9,
    title: 'Rooms: Accommodation in Balibo | Balibó Fort Hotel',
    description: 'Eight air-conditioned rooms inside Balibó Fort, with one large bed or two singles, and a pool above the valley. Breakfast, internet and parking are included.' },
  { id: 'dining', file: 'dining', path: '/dining/', nav: 'Restaurant', priority: 0.9, over: true,
    title: 'Restaurant in Balibo | Balibó Fort Hotel',
    description: 'Timorese and international dishes in the restored Fort House in Balibo, with a bar and a terrace. Reserve a table by phone or email.' },
  { id: 'history', file: 'history', path: '/history/', nav: 'The Fort', priority: 0.8, scripts: ['compare'],
    title: 'History of Balibo Fort | Balibó Fort Hotel',
    description: 'Why the Portuguese built a fort at Balibo, how the Fort House was restored, the Veterans’ Museum inside the walls, and the memory of October 1975.' },
  { id: 'experiences', file: 'experiences', path: '/experiences/', nav: 'Around Balibó', priority: 0.7, over: true,
    title: 'Things to Do Around Balibo | Balibó Fort Hotel',
    description: 'The Veterans’ Museum, a guided trail to Gruta Morutau, a natural cave 20 minutes on foot and Marobo Hot Spring, all from Balibó Fort Hotel.' },
  { id: 'events', file: 'events', path: '/events/', nav: 'Events', priority: 0.7,
    title: 'Events and Meetings in Balibo | Balibó Fort Hotel',
    description: 'An air-conditioned events centre for up to 60 seated guests and gardens for up to 250, inside the walls of Balibó Fort.' },
  { id: 'gallery', file: 'gallery', path: '/gallery/', nav: 'Gallery', priority: 0.6, scripts: ['lightbox'],
    title: 'Photographs | Balibó Fort Hotel',
    description: 'Photographs of Balibó Fort Hotel: the fort and its gardens, the rooms, the restaurant, the pool and the places to visit around Balibo.' },
  { id: 'location-and-contact', file: 'location-and-contact', path: '/location-and-contact/', short: 'Getting here', priority: 0.8,
    title: 'Getting to Balibo and Contact | Balibó Fort Hotel',
    description: 'Balibó Fort Hotel is in Balibo, Bobonaro, about 2h30 by road west of Dili. Directions, telephone +670 7777 4845 and email.' },
  { id: 'booking', file: 'booking', path: '/booking/', priority: 0.9, short: 'Book a room',
    title: 'Book a Room or a Table | Balibó Fort Hotel',
    description: 'Book a room at Balibó Fort Hotel online, reserve a table at the restaurant, or ask about an event, directly with the hotel.' },
  { id: '404', file: '404', path: '/404.html', noindex: true, sitemap: false,
    title: 'Page not found | Balibó Fort Hotel', description: 'This page does not exist. Return to the Balibó Fort Hotel home page, or book a room.' },
];

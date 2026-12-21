'use strict';

const PHONE = '27833731455';
const stock = [
  { name: '323 Sting', price: 'R 11,500' },
  { name: 'Mercedes E Coupe', price: 'R 36,000', image: '/wp-content/uploads/2017/11/mercedes-e-class-1-550x330.jpg' },
  { name: 'BMW M4 DCT', price: 'R 89,999' },
  { name: 'BMW M3', price: 'R 65,500' },
  { name: 'BMW i8', price: 'R 65,500', image: '/wp-content/uploads/2017/11/bmw-i8-2-550x330.jpg' },
  { name: '1968 GT 390', price: 'R 220,000' },
  { name: 'Isuzu KB250', price: 'R 38,000' },
  { name: 'Toyota Avanza', price: 'R 40,500' },
  { name: 'Mercedes V@%)', price: 'R 345,000' },
  { name: 'Mercedes Sprinter', price: 'R 300,000' },
  { name: 'BMW X6', price: 'R 125,500' },
  { name: 'Mercedes Viano', price: 'R 219,999', image: '/wp-content/uploads/2017/11/mercedes-v-class-10-550x330.jpg' },
  { name: 'Mercedes GLE', price: 'R 129,999', image: '/media/merc-s1-2-550x330.jpg' },
  { name: 'VW Polo TSI', price: 'R 28,500', image: '/media/polo-s1-1-550x330.jpg' },
  { name: 'Isuzu KB 250', price: 'R 48,000' },
  { name: 'Opel Corsa', price: 'R 32,500', image: '/media/opel-s1-1-550x330.jpg' },
  { name: 'Jeep Grand Cherokee', price: 'R 120,000', image: '/wp-content/uploads/2017/11/jeep-grand-cheerokee-1-550x330.jpg' },
  { name: 'Hyundai i20', price: 'R 32,500', image: '/media/hyndai-s1-1-550x330.jpg' },
  { name: 'Toyota Hilux GD-6', price: 'R 78,500', image: '/media/hilux-s1-1-550x330.jpg' },
  { name: 'WV Golf Citi', price: 'R 20,000', image: '/media/citi-s1-1-550x330.jpg' },
  { name: 'Mercedes G-Wagon', price: 'R 290,000', image: '/media/merc-s2-1-550x330.jpg' },
  { name: 'Range Rover Evoque', price: 'Price on request', image: '/media/rangerover-s1-1-550x330.jpg' },
  { name: 'VW Golf 5', price: 'R 46,500', image: '/media/gti-s1-1-550x330.jpg' },
  { name: '2002 Corolla', price: 'R 18,500' },
  { name: 'Ford Focus 1.6 TDCi', price: 'R 35,000', image: '/wp-content/uploads/2017/11/ford-focus-1-550x330.jpg' },
  { name: 'Toyota Tazz', price: null, image: '/media/tazz-s1-1-550x330.jpg' },
  { name: 'Nissan Juke', price: null, image: '/media/juke-s1-3-550x330.jpg' }
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function whatsappUrl(message) {
  return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(message);
}

function vehicleCard(vehicle) {
  const name = escapeHtml(vehicle.name);
  const price = escapeHtml(vehicle.price || 'Price on request');
  const photo = vehicle.image
    ? '<img class="vehicle-photo" src="' + escapeHtml(vehicle.image) + '" alt="' + name + '" loading="lazy">'
    : '<div class="empty-photo" aria-hidden="true"></div>';
  const message = 'Hello MDALA MOTORS, I am interested in the ' + vehicle.name +
    '. Please share more details and confirm availability.';

  return '<article class="vehicle"><div>' + photo +
    '<span class="tag">Available stock</span><h3>' + name +
    '</h3><div class="price">' + price +
    '</div></div><div class="vehicle-foot"><a target="_blank" rel="noopener noreferrer" href="' +
    whatsappUrl(message) + '">WhatsApp enquiry ↗</a><a href="tel:+27833731455">Call ↗</a></div></article>';
}

document.querySelectorAll('[data-stock]').forEach((element) => {
  const limit = Number(element.dataset.limit || stock.length);
  element.innerHTML = stock.slice(0, limit).map(vehicleCard).join('');
});

const search = document.querySelector('#stock-search');
if (search) {
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    document.querySelectorAll('#stock-grid .vehicle').forEach((vehicle) => {
      vehicle.hidden = !vehicle.textContent.toLowerCase().includes(query);
    });
  });
}

const menu = document.querySelector('.menu');
if (menu) {
  menu.addEventListener('click', () => {
    const links = document.querySelector('.links');
    if (links) links.classList.toggle('open');
  });
}

const form = document.querySelector('#enquiry-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [
      'Hello MDALA MOTORS.',
      'Name: ' + (data.get('name') || ''),
      'Contact: ' + (data.get('contact') || ''),
      'Vehicle: ' + (data.get('vehicle') || ''),
      'Message: ' + (data.get('message') || '')
    ].join('\n');
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
  });
}

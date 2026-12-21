'use strict';

const PHONE = '27833731455';
const stock = [
  { name: '323 Sting', price: 'R 11,500' },
  { name: 'Mercedes E Coupe', price: 'R 36,000', image: 'wp-content/uploads/2017/11/mercedes-e-class-1-550x330.jpg' },
  { name: 'BMW M4 DCT', price: 'R 89,999' },
  { name: 'BMW M3', price: 'R 65,500' },
  { name: 'BMW i8', price: 'R 65,500', image: 'wp-content/uploads/2017/11/bmw-i8-2-550x330.jpg' },
  { name: '1968 GT 390', price: 'R 220,000' },
  { name: 'Isuzu KB250', price: 'R 38,000' },
  { name: 'Toyota Avanza', price: 'R 40,500' },
  { name: 'Mercedes V@%)', price: 'R 345,000' },
  { name: 'Mercedes Sprinter', price: 'R 300,000' },
  { name: 'BMW X6', price: 'R 125,500' },
  { name: 'Mercedes Viano', price: 'R 219,999', image: 'wp-content/uploads/2017/11/mercedes-v-class-10-550x330.jpg' },
  { name: 'Mercedes GLE', price: 'R 129,999', image: 'media/merc-s1-2-550x330.jpg', gallery: ['media/merc-s1-1-550x330.jpg','media/merc-s1-2-550x330.jpg','media/merc-s1-3-550x330.jpg','media/merc-s1-4-550x330.jpg','media/merc-s1-5-550x330.jpg'] },
  { name: 'VW Polo TSI', price: 'R 28,500', image: 'media/polo-s1-1-550x330.jpg', gallery: ['media/polo-s1-1-550x330.jpg','media/polo-s1-2-550x330.jpg','media/polo-s1-3-550x330.jpg','media/polo-s1-4-550x330.jpg','media/polo-s1-5-550x330.jpg'] },
  { name: 'Isuzu KB 250', price: 'R 48,000' },
  { name: 'Opel Corsa', price: 'R 32,500', image: 'media/opel-s1-1-550x330.jpg', gallery: ['media/opel-s1-1-550x330.jpg','media/opel-s1-2-550x330.jpg'] },
  { name: 'Jeep Grand Cherokee', price: 'R 120,000', image: 'wp-content/uploads/2017/11/jeep-grand-cheerokee-1-550x330.jpg', gallery: ['wp-content/uploads/2017/11/jeep-grand-cheerokee-1-550x330.jpg','media/jeep-s1-1-550x330.jpg','media/jeep-s1-2-550x330.jpg','media/jeep-s1-4-550x330.jpg','media/jeep-s1-5-550x330.jpg','media/jeep-s1-6-550x330.jpg','media/jeep-s1-8-550x330.jpg'] },
  { name: 'Hyundai i20', price: 'R 32,500', image: 'media/hyndai-s1-1-550x330.jpg', gallery: ['media/hyndai-s1-1-550x330.jpg','media/hyndai-s1-2-550x330.jpg','media/hyndai-s1-3-550x330.jpg','media/hyndai-s1-4-550x330.jpg'] },
  { name: 'Toyota Hilux GD-6', price: 'R 78,500', image: 'media/hilux-s1-1-550x330.jpg', gallery: ['media/hilux-s1-1-550x330.jpg','media/hilux-s1-2-550x330.jpg','media/hilux-s1-3-550x330.jpg','media/hilux-s1-4-550x330.jpg','media/hilux-s1-5-550x330.jpg'] },
  { name: 'WV Golf Citi', price: 'R 20,000', image: 'media/citi-s1-1-550x330.jpg', gallery: ['media/citi-s1-1-550x330.jpg','media/citi-s1-2-550x330.jpg','media/citi-s1-3-550x330.jpg','media/citi-s1-4-550x330.jpg','media/citi-s1-5-550x330.jpg','media/citi-s1-6-550x330.jpg','media/citi-s1-8-550x330.jpg','media/citi-s1-9-550x330.jpg','media/citi-s1-10-550x330.jpg'] },
  { name: 'Mercedes G-Wagon', price: 'R 290,000', image: 'media/merc-s2-1-550x330.jpg', gallery: ['media/merc-s2-1-550x330.jpg','media/merc-s2-2-550x330.jpg','media/merc-s2-3-550x330.jpg','media/merc-s2-4-550x330.jpg','media/merc-s2-5-550x330.jpg'] },
  { name: 'Range Rover Evoque', price: 'Price on request', image: 'media/rangerover-s1-1-550x330.jpg', gallery: ['media/rangerover-s1-1-550x330.jpg','media/rangerover-s1-2-550x330.jpg','media/rangerover-s1-3-550x330.jpg','media/rangerover-s1-4-550x330.jpg','media/rangerover-s1-5-550x330.jpg'] },
  { name: 'VW Golf 5', price: 'R 46,500', image: 'media/gti-s1-1-550x330.jpg', gallery: ['media/gti-s1-1-550x330.jpg','media/gti-s1-2-550x330.jpg','media/gti-s1-3-550x330.jpg','media/gti-s1-4-550x330.jpg'] },
  { name: '2002 Corolla', price: 'R 18,500' },
  { name: 'Ford Focus 1.6 TDCi', price: 'R 35,000', image: 'wp-content/uploads/2017/11/ford-focus-1-550x330.jpg' }
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function whatsappUrl(vehicle, extra) {
  const message = [
    'Hello MDALA MOTORS,',
    'I am interested in: ' + vehicle.name,
    'Listed price: ' + (vehicle.price || 'Price on request'),
    extra || 'Please share the vehicle details and confirm availability.'
  ].join('\n');
  return 'https://api.whatsapp.com/send?phone=' + PHONE + '&text=' + encodeURIComponent(message);
}

function vehicleCard(vehicle, index) {
  const name = escapeHtml(vehicle.name);
  const price = escapeHtml(vehicle.price || 'Price on request');
  const photo = vehicle.image
    ? '<img class="vehicle-photo" src="' + escapeHtml(vehicle.image) + '" alt="' + name + '" loading="lazy">'
    : '<div class="empty-photo" aria-hidden="true"></div>';
  return '<article class="vehicle"><a class="vehicle-main" href="vehicle/?id=' + index + '">' + photo +
    '<span class="tag">Available stock</span><h3>' + name +
    '</h3><div class="price">' + price + '</div><span class="detail-link">View vehicle details →</span></a>' +
    '<div class="vehicle-foot"><a target="_blank" rel="noopener noreferrer" href="' +
    whatsappUrl(vehicle) + '">WhatsApp enquiry ↗</a><a href="tel:+27833731455">Call ↗</a></div></article>';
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

const detail = document.querySelector('#vehicle-detail');
if (detail) {
  const rawId = new URLSearchParams(window.location.search).get('id');
  const index = Number(rawId);
  const vehicle = Number.isInteger(index) && index >= 0 ? stock[index] : null;
  if (!vehicle) {
    detail.innerHTML = '<div class="notice">Vehicle not found. Please return to our stock page.</div>';
  } else {
    const gallery = vehicle.gallery && vehicle.gallery.length ? vehicle.gallery : (vehicle.image ? [vehicle.image] : []);
    const mainImage = gallery.length
      ? '<img id="main-vehicle-image" class="detail-main-image" src="' + escapeHtml(gallery[0]) + '" alt="' + escapeHtml(vehicle.name) + '">'
      : '<div class="detail-no-photo">Photos for this vehicle are not currently available. Contact us for pictures.</div>';
    const thumbs = gallery.length > 1 ? '<div class="gallery-thumbs">' + gallery.map((src, i) =>
      '<button type="button" class="gallery-thumb" data-image="' + escapeHtml(src) + '" aria-label="View photo ' + (i + 1) + '">' +
      '<img src="' + escapeHtml(src) + '" alt="" loading="lazy"></button>').join('') + '</div>' : '';
    detail.innerHTML = '<div class="detail-layout"><div class="detail-gallery">' + mainImage + thumbs +
      '</div><div class="detail-info"><div class="eyebrow">MDALA MOTORS · BOKSBURG</div>' +
      '<h1>' + escapeHtml(vehicle.name) + '</h1><div class="detail-price">' + escapeHtml(vehicle.price || 'Price on request') +
      '</div><p class="muted">Contact our team to confirm availability and request further vehicle information.</p>' +
      '<div class="actions"><a class="btn" target="_blank" rel="noopener noreferrer" href="' + whatsappUrl(vehicle, 'Please send me more photos and the full details for this vehicle.') +
      '">Enquire on WhatsApp</a><a class="btn outline" href="tel:+27833731455">Call MDALA MOTORS</a></div>' +
      '<div class="notice">Vehicle specifications, condition and availability must be confirmed directly with MDALA MOTORS.</div>' +
      '<a class="back-link" href="../cars/">← Back to all vehicles</a></div></div>';
    detail.querySelectorAll('.gallery-thumb').forEach((button) => {
      button.addEventListener('click', () => {
        const main = detail.querySelector('#main-vehicle-image');
        if (main) main.src = button.dataset.image;
      });
    });
  }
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
    window.location.href = 'https://api.whatsapp.com/send?phone=' + PHONE + '&text=' + encodeURIComponent(message);
  });
}

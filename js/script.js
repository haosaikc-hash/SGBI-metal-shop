const WHATSAPP_NUMBER = "919940299640"; // Shree Ganesan Balaji Industries WhatsApp number

const products = [
  { name:"Mudguard — Single Axle", category:"Mudguards", spec1label:"Material", spec1:"1.2 mm MS Sheet", spec2label:"Fits", spec2:"Tractor / Single Axle Trailer", unit:"starting from, per pair", rate:850, tag:"Popular" },
  { name:"Mudguard — Tandem / Heavy Duty", category:"Mudguards", spec1label:"Material", spec1:"2 mm MS Sheet", spec2label:"Fits", spec2:"Truck / Tandem Axle / Load Vehicle", unit:"starting from, per pair", rate:1350 },
  { name:"Shutter Cover Box — Standard", category:"Shutter Boxes", spec1label:"Material", spec1:"0.8 mm GI Sheet", spec2label:"Size Range", spec2:"Up to 8 ft width", unit:"starting from, per box", rate:1450, tag:"Best Seller" },
  { name:"Shutter Cover Box — Heavy Duty", category:"Shutter Boxes", spec1label:"Material", spec1:"1 mm GI / Colour Coated", spec2label:"Size Range", spec2:"8–14 ft width", unit:"starting from, per box", rate:2200 },
  { name:"Tool Box — Standard", category:"Tool Boxes", spec1label:"Material", spec1:"1 mm MS Sheet", spec2label:"Size", spec2:"2 x 1.5 x 1.5 ft", unit:"starting from, per piece", rate:1800 },
  { name:"Tool Box — Fully Customized", category:"Tool Boxes", spec1label:"Material", spec1:"MS / SS, your choice", spec2label:"Customization", spec2:"Size, lock, compartments — any spec", unit:"custom quote", rate:null, tag:"Made to Order" },
];

const productIllustrations = {
  "Mudguards": `<img src="images/mudguard.jpg" alt="Sheet metal mudguard">`,
  "Shutter Boxes": `<img src="images/shutter-box.jpg" alt="Shutter cover box">`,
  "Tool Boxes": `<img src="images/toolbox.jpg" alt="Customized tool box">`
};

const categoryIcons = productIllustrations;

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const catFilters = document.getElementById('catFilters');
const resultCount = document.getElementById('resultCount');
let activeCategory = "All";

function waLink(product){
  const msg = `Hi Shree Ganesan Balaji Industries, I'd like a quote for:%0A${product.name} (${product.spec1}) — Qty: ___%0ASize/customization needed: ___`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

function render(){
  const query = searchInput.value.trim().toLowerCase();
  const filtered = products.filter(p=>{
    const matchesCat = activeCategory === "All" || p.category === activeCategory;
    const haystack = `${p.name} ${p.category} ${p.spec1} ${p.spec2}`.toLowerCase();
    const matchesQuery = haystack.includes(query);
    return matchesCat && matchesQuery;
  });

  resultCount.textContent = `${filtered.length} item${filtered.length!==1?'s':''}`;

  if(filtered.length === 0){
    grid.innerHTML = `<div class="no-results"><b>No matching products</b>Try "mudguard", "shutter box", or "tool box", or clear the search.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i)=>`
    <div class="card">
      ${p.tag ? `<div class="card-tag">${p.tag}</div>` : ''}
      <div class="card-image">${productIllustrations[p.category] || ''}</div>
      <h3>${p.name}</h3>
      <span class="cat-label">${p.category}</span>
      <div class="spec-row"><span>${p.spec1label}</span><span>${p.spec1}</span></div>
      <div class="spec-row"><span>${p.spec2label}</span><span>${p.spec2}</span></div>
      <div class="price-row">
        ${p.rate ? `<span class="price">&#8377;${p.rate}</span>` : `<span class="price" style="font-size:1.1rem;">Custom Quote</span>`}
        <small>${p.unit}</small>
      </div>
      <button class="wa-btn" data-idx="${i}">
        <svg viewBox="0 0 24 24"><path d="M17.6 6.3A8.86 8.86 0 0 0 12 4a8.9 8.9 0 0 0-8.9 8.9c0 1.57.41 3.1 1.19 4.44L3 21l3.79-1.24a8.87 8.87 0 0 0 4.21 1.07h0a8.9 8.9 0 0 0 8.9-8.9 8.86 8.86 0 0 0-2.3-5.63zM12 19.4h0a7.5 7.5 0 0 1-3.83-1.05l-.27-.16-2.85.94.93-2.78-.18-.28A7.44 7.44 0 0 1 4.6 12.9 7.5 7.5 0 0 1 12 5.4a7.44 7.44 0 0 1 5.29 2.19 7.44 7.44 0 0 1 2.2 5.3 7.5 7.5 0 0 1-7.49 7.51z"/></svg>
        Enquire on WhatsApp
      </button>
    </div>
  `).join('');

  grid.querySelectorAll('.wa-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const p = filtered[Number(btn.dataset.idx)];
      window.open(waLink(p), '_blank');
    });
  });
}

function buildFilters(){
  const cats = ["All", ...new Set(products.map(p=>p.category))];
  catFilters.innerHTML = cats.map(c=>`<button class="cat-btn ${c===activeCategory?'active':''}" data-cat="${c}">${c}</button>`).join('');
  catFilters.querySelectorAll('.cat-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      activeCategory = btn.dataset.cat;
      catFilters.querySelectorAll('.cat-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });
}

searchInput.addEventListener('input', render);

const fabBtn = document.getElementById('fabBtn');
const footWaLink = document.getElementById('footWaLink');
const generalWa = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Shree%20Ganesan%20Balaji%20Industries%2C%20I%27d%20like%20to%20enquire%20about%20your%20sheet%20rates.`;
fabBtn.addEventListener('click', ()=>window.open(generalWa, '_blank'));
footWaLink.addEventListener('click', (e)=>{ e.preventDefault(); window.open(generalWa, '_blank'); });

buildFilters();
render();

const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
navToggle.addEventListener('click', ()=>{
  const isOpen = mobileMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  navToggle.innerHTML = isOpen ? '&#10005;' : '&#9776;';
});
mobileMenu.querySelectorAll('[data-nav-link]').forEach(link=>{
  link.addEventListener('click', ()=>{
    mobileMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    navToggle.innerHTML = '&#9776;';
  });
});

const orderStatusWa = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Shree%20Ganesan%20Balaji%20Industries%2C%20I%27d%20like%20to%20check%20the%20status%20of%20my%20order.%20My%20name%2Fphone%20number%3A%20___`;

document.querySelectorAll('[data-action="all-categories"]').forEach(link=>{
  link.addEventListener('click', ()=>{
    activeCategory = "All";
    searchInput.value = "";
    buildFilters();
    render();
  });
});

document.querySelectorAll('[data-action="message"]').forEach(link=>{
  link.addEventListener('click', (e)=>{
    e.preventDefault();
    window.open(generalWa, '_blank');
  });
});

document.querySelectorAll('[data-action="my-orders"]').forEach(link=>{
  link.addEventListener('click', (e)=>{
    e.preventDefault();
    window.open(orderStatusWa, '_blank');
  });
});
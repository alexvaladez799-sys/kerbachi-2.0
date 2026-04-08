import { layout } from './layout'

type Item = { name: string; desc: string; price: string; img?: string; tag?: string }
type Section = { id: string; title: string; subtitle?: string; items: Item[] }

const sections: Section[] = [
  {
    id: 'plates',
    title: 'Hibachi Plates',
    subtitle: 'All plates include hibachi fried rice, grilled vegetables, ginger salad, and choice of sauce.',
    items: [
      { name: 'Hibachi Steak',  price: '18', tag: 'Best Seller',  img: '/images/steak-plate.png',    desc: 'Prime beef, teppanyaki-seared over open flame.' },
      { name: 'New York Strip', price: '20', tag: 'Premium Cut',  img: '/images/new-york-steak.png', desc: 'USDA prime cut, hibachi butter glaze and house sear.' },
      { name: 'Volcano Shrimp', price: '16', tag: 'Fan Favorite', img: '/images/shrimp-plate.png',   desc: 'Jumbo tiger shrimp, hibachi butter, signature yum yum sauce.' },
      { name: 'Hibachi Chicken',price: '14',                       img: '/images/chicken-plate.png',  desc: 'Teriyaki-glazed chicken, teppanyaki style.' },
      { name: 'Calamari Hibachi',price:'15',                       img: '/images/calamari-plate.jpg', desc: 'Tender calamari, seasoned and flame-grilled to order.' },
      { name: 'Garden Hibachi', price: '12', tag: 'Vegetarian',    img: '/images/vegetarian-plate.png', desc: 'Fresh seasonal vegetables, flame-grilled with house seasoning.' }
    ]
  },
  {
    id: 'bowls',
    title: 'Rice Bowls',
    subtitle: 'Fast lunch favorite — hibachi fried rice with your protein.',
    items: [
      { name: 'Steak Bowl',    price: '13', desc: 'Hibachi steak, sesame fried rice, yum yum drizzle.' },
      { name: 'Shrimp Bowl',   price: '12', desc: 'Butter-glazed shrimp, fried rice, grilled onions.' },
      { name: 'Chicken Bowl',  price: '10', desc: 'Teriyaki chicken, fried rice, scallion finish.' },
      { name: 'Veggie Bowl',   price: '9',  desc: 'Seasonal vegetables, fried rice, ginger soy.' }
    ]
  },
  {
    id: 'apps',
    title: 'Starters',
    items: [
      { name: 'Crab Rangoon (6)',   price: '7', desc: 'Cream cheese, crab, sweet chili dip.' },
      { name: 'Gyoza (6)',          price: '7', desc: 'Pan-seared pork dumplings, ponzu.' },
      { name: 'Edamame',            price: '5', desc: 'Steamed and salted.' },
      { name: 'Spring Rolls (3)',   price: '6', desc: 'Crispy veggie rolls, sweet chili sauce.' }
    ]
  },
  {
    id: 'combos',
    title: 'Combos',
    subtitle: 'Pair any two proteins on one plate — one price.',
    items: [
      { name: 'Steak + Shrimp',   price: '22', tag: 'Most Loved', desc: 'Prime beef and jumbo shrimp.' },
      { name: 'Chicken + Shrimp', price: '18',                    desc: 'Teriyaki chicken and butter shrimp.' },
      { name: 'Chicken + Steak',  price: '20',                    desc: 'Teriyaki chicken and prime beef.' }
    ]
  },
  {
    id: 'sauces',
    title: 'Sauces',
    subtitle: 'House-made. Add extras for $1 each.',
    items: [
      { name: 'Yum Yum',    price: '1', desc: 'Our signature — creamy, smoky, a little sweet.' },
      { name: 'Ginger Soy', price: '1', desc: 'Fresh ginger, soy, scallion.' },
      { name: 'Spicy Mayo', price: '1', desc: 'Kewpie mayo and chili oil.' },
      { name: 'Teriyaki',   price: '1', desc: 'House-reduced, glossy and savory.' }
    ]
  },
  {
    id: 'drinks',
    title: 'Drinks',
    items: [
      { name: 'Thai Iced Tea',  price: '4', desc: 'Creamy, spiced, sweet.' },
      { name: 'Ramune',         price: '4', desc: 'Japanese marble soda.' },
      { name: 'Fountain Soda',  price: '3', desc: 'Free refills in-house.' },
      { name: 'Bottled Water',  price: '2' }
    ]
  }
]

export function menuPage() {
  const body = `
  <!-- Header -->
  <section class="relative grain">
    <div class="absolute inset-0 hero-mask">
      <img src="/images/hero-bg.png" alt="" class="w-full h-full object-cover opacity-30">
      <div class="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/80 to-ink"></div>
    </div>
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-10">
      <div class="text-xs tracking-[0.25em] uppercase text-gold">Our Menu</div>
      <h1 class="mt-2 font-display text-5xl sm:text-6xl lg:text-7xl">FRESH<span class="text-gold">.</span> FAST<span class="text-gold">.</span> FLAMED<span class="text-gold">.</span></h1>
      <p class="mt-4 text-paper/70 max-w-2xl">Every plate is made to order. Prices are for pickup & dine-in. Tax not included.</p>
    </div>
  </section>

  <!-- Section jump bar -->
  <div class="sticky top-16 z-30 bg-ink/85 nav-blur border-y hairline">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto no-scrollbar">
      <nav class="flex gap-1 py-3 text-xs sm:text-sm whitespace-nowrap">
        ${sections.map(s => `<a href="#${s.id}" class="px-4 py-2 rounded-full border hairline hover:border-gold/60 hover:text-gold transition font-semibold uppercase tracking-widest text-paper/80">${s.title}</a>`).join('')}
      </nav>
    </div>
  </div>
  <style>.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}</style>

  <!-- Sections -->
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-20">
    ${sections.map(s => `
      <section id="${s.id}">
        <div class="flex items-end justify-between gap-6 mb-6">
          <div>
            <div class="text-xs tracking-[0.25em] uppercase text-gold">Menu</div>
            <h2 class="font-display text-4xl sm:text-5xl mt-1">${s.title.toUpperCase()}</h2>
            ${s.subtitle ? `<p class="mt-2 text-sm text-paper/60 max-w-2xl">${s.subtitle}</p>` : ''}
          </div>
        </div>
        <div class="grid gap-5 sm:gap-6 ${s.items.some(i => i.img) ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}">
          ${s.items.map(i => i.img ? `
            <article class="card-hover group rounded-2xl overflow-hidden bg-ink-2 border hairline">
              <div class="relative aspect-[4/3] overflow-hidden bg-ink-3">
                <img src="${i.img}" alt="${i.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                ${i.tag ? `<div class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ink/80 border border-gold/40 text-[10px] font-bold tracking-widest uppercase text-gold">${i.tag}</div>` : ''}
              </div>
              <div class="p-5">
                <div class="flex items-baseline justify-between gap-3">
                  <h3 class="font-display text-2xl tracking-wide">${i.name}</h3>
                  <span class="font-display text-2xl text-gold">$${i.price}</span>
                </div>
                <p class="mt-2 text-sm text-paper/65 leading-relaxed">${i.desc}</p>
              </div>
            </article>
          ` : `
            <div class="flex items-baseline gap-4 py-4 border-b hairline">
              <div class="min-w-0 flex-1">
                <div class="flex items-baseline gap-2">
                  <h3 class="font-display text-xl sm:text-2xl tracking-wide truncate">${i.name}</h3>
                  ${i.tag ? `<span class="text-[10px] font-bold tracking-widest uppercase text-gold">· ${i.tag}</span>` : ''}
                </div>
                ${i.desc ? `<p class="mt-1 text-sm text-paper/60">${i.desc}</p>` : ''}
              </div>
              <div class="flex-none font-display text-xl sm:text-2xl text-gold">$${i.price}</div>
            </div>
          `).join('')}
        </div>
      </section>
    `).join('')}

    <section class="rounded-3xl border hairline bg-ink-2/60 p-6 sm:p-10 text-center">
      <div class="text-xs tracking-[0.25em] uppercase text-gold">Ready to order?</div>
      <h3 class="font-display text-3xl sm:text-5xl mt-2">CALL AHEAD · SKIP THE WAIT</h3>
      <p class="mt-3 text-paper/65 max-w-xl mx-auto">We'll have it hot and bagged when you get here.</p>
      <div class="mt-6 flex flex-wrap gap-3 justify-center">
        <a href="tel:+15594086027" class="btn-gold rounded-full px-6 py-3 text-sm">Call (559) 408-6027</a>
        <a href="/#find" class="btn-ghost rounded-full px-6 py-3 text-sm font-semibold">Directions</a>
      </div>
    </section>
  </div>
  `

  return layout({ title: 'Menu — Kerbachi Hibachi', active: 'menu', children: body })
}

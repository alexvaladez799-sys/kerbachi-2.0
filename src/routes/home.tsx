import { layout } from './layout'

const features = [
  { img: '/images/steak-plate.png',     name: 'Hibachi Steak',  price: '$18', tag: 'Best Seller',   desc: 'Prime beef, teppanyaki-seared over open flame. Sesame fried rice, grilled vegetables, ginger salad.' },
  { img: '/images/shrimp-plate.png',    name: 'Volcano Shrimp', price: '$16', tag: 'Fan Favorite',  desc: 'Jumbo tiger shrimp, hibachi butter glaze. Fried rice, signature yum yum sauce.' },
  { img: '/images/new-york-steak.png',  name: 'New York Strip', price: '$20', tag: 'Premium Cut',   desc: 'USDA prime cut, hibachi butter sear. Fried rice, grilled vegetables, house sauce.' }
]

export function homePage() {
  const body = `
  <!-- HERO -->
  <section class="relative overflow-hidden grain">
    <div class="absolute inset-0 hero-mask">
      <img src="/images/hero-bg.png" alt="" class="w-full h-full object-cover object-center opacity-60">
      <div class="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/70 to-ink"></div>
    </div>
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-32 pb-24 sm:pb-32">
      <div class="max-w-3xl fade-up">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/40 bg-ink-2/60">
          <span class="h-1.5 w-1.5 rounded-full bg-gold animate-pulse"></span>
          <span class="text-xs font-semibold tracking-widest uppercase text-gold">Kerman · California</span>
        </div>
        <h1 class="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tight">
          FLAME<span class="text-gold">.</span> STEEL<span class="text-gold">.</span><br>
          <span class="text-gold">HONEST</span> HIBACHI.
        </h1>
        <p class="mt-6 text-base sm:text-lg text-paper/75 max-w-xl leading-relaxed">
          Teppanyaki-seared over open flame, plated the moment it comes off the grill. Prime cuts, jumbo shrimp, fried rice cooked in front of you — no shortcuts, no compromises.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="/menu" class="btn-gold rounded-full px-6 py-3 text-sm">View Full Menu</a>
          <a href="tel:+15594086027" class="btn-ghost rounded-full px-6 py-3 text-sm font-semibold">Call to Order · (559) 408-6027</a>
        </div>
        <div class="mt-10 grid grid-cols-3 max-w-md gap-4 text-center sm:text-left">
          <div>
            <div class="font-display text-2xl sm:text-3xl text-gold">Fast</div>
            <div class="text-xs uppercase tracking-widest text-paper/55">Pickup</div>
          </div>
          <div class="border-x hairline sm:border-0">
            <div class="font-display text-2xl sm:text-3xl text-gold">Fresh</div>
            <div class="text-xs uppercase tracking-widest text-paper/55">To Order</div>
          </div>
          <div>
            <div class="font-display text-2xl sm:text-3xl text-gold">Prime</div>
            <div class="text-xs uppercase tracking-widest text-paper/55">Ingredients</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FEATURED DISHES -->
  <section class="relative -mt-16 sm:-mt-20 lg:-mt-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-end justify-between mb-8 sm:mb-10">
        <div>
          <div class="text-xs tracking-[0.25em] uppercase text-gold">Signature Plates</div>
          <h2 class="font-display text-4xl sm:text-5xl mt-2">STRAIGHT OFF THE GRILL</h2>
        </div>
        <a href="/menu" class="hidden sm:inline-flex items-center text-sm font-semibold text-paper/75 hover:text-gold transition">See all →</a>
      </div>
      <div class="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        ${features.map(f => `
          <article class="card-hover group relative rounded-2xl overflow-hidden bg-ink-2 border hairline">
            <div class="aspect-[4/3] overflow-hidden bg-ink-3">
              <img src="${f.img}" alt="${f.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
            </div>
            <div class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ink/80 border border-gold/40 text-[10px] font-bold tracking-widest uppercase text-gold">${f.tag}</div>
            <div class="p-5 sm:p-6">
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="font-display text-2xl sm:text-3xl tracking-wide">${f.name}</h3>
                <span class="font-display text-2xl text-gold">${f.price}</span>
              </div>
              <p class="mt-2 text-sm text-paper/65 leading-relaxed">${f.desc}</p>
            </div>
          </article>
        `).join('')}
      </div>
      <div class="mt-8 sm:hidden text-center">
        <a href="/menu" class="btn-ghost inline-block rounded-full px-6 py-3 text-sm font-semibold">See the full menu →</a>
      </div>
    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" class="mt-24 sm:mt-32">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2 items-center">
      <div class="relative rounded-2xl overflow-hidden aspect-[5/4] lg:aspect-[6/5] bg-ink-2">
        <img src="/images/chicken-plate.png" alt="Hibachi chicken" class="absolute inset-0 w-full h-full object-cover">
        <div class="absolute inset-0 bg-gradient-to-tr from-ink via-transparent to-transparent"></div>
        <div class="absolute bottom-5 left-5 right-5">
          <div class="font-display text-gold text-sm tracking-widest">SINCE DAY ONE</div>
          <div class="font-display text-3xl sm:text-4xl mt-1">Built for Kerman.</div>
        </div>
      </div>
      <div>
        <div class="text-xs tracking-[0.25em] uppercase text-gold">Our Kitchen</div>
        <h2 class="font-display text-4xl sm:text-5xl mt-2 leading-[0.95]">Teppanyaki the way it should be.</h2>
        <p class="mt-5 text-paper/70 leading-relaxed">
          Kerbachi is Kerman's take on hibachi — fast, fresh, and cooked to order on a blazing flat-top. We use prime cuts, jumbo shrimp, and garden vegetables; we don't reheat, we don't cut corners, and every plate lands on the counter still sizzling.
        </p>
        <ul class="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
          <li class="flex items-start gap-3"><span class="mt-1 h-1.5 w-1.5 rounded-full bg-gold flex-none"></span><span class="text-paper/80">Prime beef & tiger shrimp</span></li>
          <li class="flex items-start gap-3"><span class="mt-1 h-1.5 w-1.5 rounded-full bg-gold flex-none"></span><span class="text-paper/80">Sesame fried rice, made fresh</span></li>
          <li class="flex items-start gap-3"><span class="mt-1 h-1.5 w-1.5 rounded-full bg-gold flex-none"></span><span class="text-paper/80">Signature yum yum & house sauces</span></li>
          <li class="flex items-start gap-3"><span class="mt-1 h-1.5 w-1.5 rounded-full bg-gold flex-none"></span><span class="text-paper/80">Fast pickup · walk-ins welcome</span></li>
        </ul>
      </div>
    </div>
  </section>

  <!-- FIND US -->
  <section id="find" class="mt-24 sm:mt-32">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="rounded-3xl border hairline bg-ink-2/60 p-6 sm:p-10 lg:p-14 relative overflow-hidden">
        <div class="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl pointer-events-none"></div>
        <div class="relative grid gap-10 lg:grid-cols-2">
          <div>
            <div class="text-xs tracking-[0.25em] uppercase text-gold">Find Us</div>
            <h2 class="font-display text-4xl sm:text-5xl mt-2">COME HUNGRY.</h2>
            <p class="mt-4 text-paper/70 max-w-md">Walk in, call ahead, or pull up for pickup. We're on Madera Ave, right in the heart of Kerman.</p>
            <div class="mt-8 grid sm:grid-cols-2 gap-5">
              <div>
                <div class="text-[11px] uppercase tracking-widest text-paper/50">Address</div>
                <div class="mt-1 text-paper/90">100 N Madera Ave<br>Kerman, CA 93630</div>
              </div>
              <div>
                <div class="text-[11px] uppercase tracking-widest text-paper/50">Phone</div>
                <a href="tel:+15594086027" class="mt-1 block text-gold font-semibold">(559) 408-6027</a>
              </div>
              <div>
                <div class="text-[11px] uppercase tracking-widest text-paper/50">Hours</div>
                <div class="mt-1 text-paper/90">Tue – Sun · 11 AM – 9 PM<br><span class="text-ember">Monday closed</span></div>
              </div>
              <div>
                <div class="text-[11px] uppercase tracking-widest text-paper/50">Service</div>
                <div class="mt-1 text-paper/90">Walk-in · Pickup · Call-ahead</div>
              </div>
            </div>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href="https://maps.google.com/?q=100+N+Madera+Ave,+Kerman,+CA+93630" target="_blank" class="btn-gold rounded-full px-6 py-3 text-sm">Get Directions</a>
              <a href="tel:+15594086027" class="btn-ghost rounded-full px-6 py-3 text-sm font-semibold">Call Now</a>
            </div>
          </div>
          <div class="rounded-2xl overflow-hidden border hairline aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
            <iframe
              src="https://www.google.com/maps?q=100+N+Madera+Ave,+Kerman,+CA+93630&output=embed"
              class="w-full h-full"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              style="border:0;filter:grayscale(30%) contrast(1.05) brightness(0.85);"></iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
  `

  return layout({ title: 'Kerbachi Hibachi — Kerman, CA', active: 'home', children: body })
}

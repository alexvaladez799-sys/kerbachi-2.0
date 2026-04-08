export function layout(opts: { title: string; active: 'home' | 'menu'; children: string }) {
  const { title, active, children } = opts
  const navLink = (href: string, label: string, key: 'home' | 'menu') =>
    `<a href="${href}" class="relative px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-colors ${
      active === key ? 'text-gold' : 'text-paper/75 hover:text-paper'
    }">${label}${active === key ? '<span class="absolute left-3 right-3 -bottom-0.5 h-px bg-gold"></span>' : ''}</a>`

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#0B0C0F">
<meta name="description" content="Kerbachi Hibachi — teppanyaki-seared, cooked to order. Kerman, CA.">
<title>${title}</title>
<link rel="icon" href="/images/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<script src="https://cdn.tailwindcss.com"></script>
<script>
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0B0C0F', 1: '#0B0C0F', 2: '#141620', 3: '#1C1F2B' },
        paper: { DEFAULT: '#F4EFE6', 2: 'rgba(244,239,230,0.72)', 3: 'rgba(244,239,230,0.55)' },
        gold: { DEFAULT: '#E3B24B', dark: '#B8892B', light: '#F3CE75' },
        ember: '#D9482B'
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        gold: '0 20px 60px -20px rgba(227,178,75,0.35)'
      }
    }
  }
}
</script>
<style>
  html, body { background: #0B0C0F; color: #F4EFE6; }
  body { font-family: Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
  .font-display { font-family: "Bebas Neue", system-ui, sans-serif; letter-spacing: 0.02em; }
  .grain::before {
    content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .06; mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  }
  .hero-mask {
    -webkit-mask-image: linear-gradient(180deg, #000 45%, transparent 100%);
            mask-image: linear-gradient(180deg, #000 45%, transparent 100%);
  }
  .fade-up { animation: fadeUp .9s cubic-bezier(.2,.7,.2,1) both; }
  @keyframes fadeUp { from { opacity:0; transform: translateY(14px); } to { opacity:1; transform:none; } }
  .nav-blur { backdrop-filter: saturate(140%) blur(12px); -webkit-backdrop-filter: saturate(140%) blur(12px); }
  .card-hover { transition: transform .4s cubic-bezier(.2,.7,.2,1), box-shadow .4s; }
  .card-hover:hover { transform: translateY(-4px); box-shadow: 0 30px 60px -30px rgba(227,178,75,0.28); }
  .btn-gold {
    background: linear-gradient(180deg, #F3CE75, #E3B24B 45%, #B8892B);
    color: #0B0C0F; font-weight: 800; letter-spacing: .02em;
    box-shadow: 0 10px 30px -10px rgba(227,178,75,0.55), inset 0 1px 0 rgba(255,255,255,.35);
  }
  .btn-gold:hover { filter: brightness(1.05); }
  .btn-ghost { border: 1px solid rgba(244,239,230,0.22); color: #F4EFE6; }
  .btn-ghost:hover { border-color: #E3B24B; color: #E3B24B; }
  .hairline { border-color: rgba(244,239,230,0.10); }
  :target { scroll-margin-top: 80px; }
</style>
</head>
<body class="min-h-dvh bg-ink text-paper antialiased">
  <header class="fixed top-0 inset-x-0 z-50 nav-blur bg-ink/70 border-b hairline">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="/" class="flex items-center gap-3">
        <img src="/images/logo.png" alt="Kerbachi" class="h-9 w-9 rounded-full object-cover ring-1 ring-gold/40">
        <span class="font-display text-xl sm:text-2xl tracking-widest">KERBACHI<span class="text-gold">·</span>HIBACHI</span>
      </a>
      <nav class="hidden md:flex items-center gap-1">
        ${navLink('/', 'Home', 'home')}
        ${navLink('/menu', 'Menu', 'menu')}
        <a href="/#about" class="px-3 py-2 text-sm font-semibold tracking-wide uppercase text-paper/75 hover:text-paper">About</a>
        <a href="/#find" class="px-3 py-2 text-sm font-semibold tracking-wide uppercase text-paper/75 hover:text-paper">Find Us</a>
        <a href="tel:+15594086027" class="ml-3 btn-gold rounded-full px-5 py-2 text-sm">Call · Order</a>
      </nav>
      <button id="navBtn" aria-label="Menu" class="md:hidden p-2 -mr-2 text-paper">
        <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
    <div id="navMenu" class="md:hidden hidden border-t hairline bg-ink-2/95">
      <div class="px-4 py-3 flex flex-col gap-1">
        <a href="/" class="py-3 text-base font-semibold ${active === 'home' ? 'text-gold' : 'text-paper'}">Home</a>
        <a href="/menu" class="py-3 text-base font-semibold ${active === 'menu' ? 'text-gold' : 'text-paper'}">Menu</a>
        <a href="/#about" class="py-3 text-base font-semibold text-paper">About</a>
        <a href="/#find" class="py-3 text-base font-semibold text-paper">Find Us</a>
        <a href="tel:+15594086027" class="mt-2 btn-gold rounded-full text-center py-3 text-sm">Call · (559) 408-6027</a>
      </div>
    </div>
  </header>

  <main class="pt-16">${children}</main>

  <footer class="mt-24 border-t hairline bg-ink-2/60">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <div class="flex items-center gap-3">
          <img src="/images/logo.png" alt="Kerbachi" class="h-10 w-10 rounded-full object-cover ring-1 ring-gold/40">
          <span class="font-display text-xl tracking-widest">KERBACHI<span class="text-gold">·</span>HIBACHI</span>
        </div>
        <p class="mt-4 text-sm text-paper/60 leading-relaxed">Teppanyaki-seared, cooked to order. No shortcuts, no compromises.</p>
      </div>
      <div>
        <h4 class="font-display text-gold text-lg tracking-widest">VISIT</h4>
        <p class="mt-3 text-sm text-paper/75 leading-relaxed">100 N Madera Ave<br>Kerman, CA 93630</p>
        <a href="https://maps.google.com/?q=100+N+Madera+Ave,+Kerman,+CA+93630" target="_blank" class="mt-2 inline-block text-sm text-gold hover:text-gold-light">Get directions →</a>
      </div>
      <div>
        <h4 class="font-display text-gold text-lg tracking-widest">HOURS</h4>
        <dl class="mt-3 text-sm text-paper/75 space-y-1">
          <div class="flex justify-between gap-6"><dt>Tue – Sun</dt><dd>11 AM – 9 PM</dd></div>
          <div class="flex justify-between gap-6"><dt>Monday</dt><dd class="text-ember">Closed</dd></div>
        </dl>
      </div>
      <div>
        <h4 class="font-display text-gold text-lg tracking-widest">CONTACT</h4>
        <a href="tel:+15594086027" class="mt-3 block text-sm text-paper/90 hover:text-gold">(559) 408-6027</a>
        <a href="/menu" class="mt-1 block text-sm text-paper/75 hover:text-gold">View full menu</a>
      </div>
    </div>
    <div class="border-t hairline py-5 text-center text-xs text-paper/45">
      © ${new Date().getFullYear()} Kerbachi Hibachi · Kerman, CA
    </div>
  </footer>

  <script>
    const btn = document.getElementById('navBtn');
    const menu = document.getElementById('navMenu');
    btn?.addEventListener('click', () => menu?.classList.toggle('hidden'));
    menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.add('hidden')));
  </script>
</body>
</html>`
}

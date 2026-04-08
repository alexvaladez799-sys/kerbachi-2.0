import { Hono } from 'hono'
import { homePage } from './routes/home'
import { menuPage } from './routes/menu'

const app = new Hono()

app.get('/', (c) => c.html(homePage()))
app.get('/menu', (c) => c.html(menuPage()))

app.notFound((c) => c.html(`<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>404 — Kerbachi Hibachi</title><script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[#0B0C0F] min-h-screen flex items-center justify-center p-8">
  <div class="text-center">
    <div class="text-[#E3B24B] font-black text-8xl mb-4">404</div>
    <h1 class="text-[#F4EFE6] font-bold text-2xl mb-2">Page not found</h1>
    <p class="text-[#F4EFE6]/60 mb-6">That page cooled off.</p>
    <a href="/" class="px-6 py-3 rounded-full bg-[#E3B24B] text-black font-bold hover:brightness-110 transition">Back to home</a>
  </div>
</body></html>`, 404))

export default app

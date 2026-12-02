# The Secret House — Etapa 2 revisada

Protótipo web em React, Vite, TypeScript e Three.js via React Three Fiber.

## Executar localmente
Requer Node.js 20.19+ ou 22.12+.

```bash
npm install
npm run dev
```

Abra o endereço local indicado pelo Vite.

## Build de produção
```bash
npm run typecheck
npm run build
npm run preview
```

## Controles da cena
- Desktop: arraste com o mouse para orbitar; use a roda para zoom.
- Celular: arraste para orbitar; use pinça para zoom.

## Cenário revisado
A casa foi redesenhada com volumes arquitetônicos mais marcados, frontões, telhados inclinados em várias águas, torre, varanda, janelas iluminadas, vitral, jardim, árvores e lanternas. A câmera foi reenquadrada para destacar a arquitetura.

## Deploy na Vercel
Framework: Vite. Build: `npm run build`. Output: `dist`. Install: `npm install`.

## Supabase
As variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` serão usadas na Etapa 4. Nunca exponha a chave `service_role` no frontend.

## Ainda fora do escopo
Personagens controláveis, colisões, portas funcionais, itens, esconderijos, visão, multiplayer e placar serão desenvolvidos nas próximas etapas.

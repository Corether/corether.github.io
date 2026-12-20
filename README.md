# Corether — Web corporativa

Repositori del lloc web corporatiu de **Corether**, desplegat a [corether.github.io](https://corether.github.io).

Aquest projecte forma part del *Projecte Intermodular 1: Definició i identitat corporativa de l'empresa* del CFGM de Sistemes Microinformàtics i Xarxes (SMX).

## Qui som

Som una empresa d'informàtica especialitzada en quatre àrees:

- **Ciberseguretat** — Auditories, tallafocs, còpies de seguretat i protecció de dades (César)
- **Desenvolupament web** — Disseny UI/UX a Figma i desenvolupament de webs a mida (César)
- **Hardware** — Muntatge d'equips a mida, diagnòstic, reparació i manteniment (Isaac)
- **Videojocs** — Disseny i programació de videojocs 2D/3D i projectes interactius (Manel)

## Disseny i tecnologies

El disseny previ de la web s'ha fet de manera col·laborativa a [Figma](https://www.figma.com/design/Eu30vc9yhsYPxl8pyKvHVO) (paleta de colors, tipografies, components i vistes d'escriptori i mòbil).

Per a la implementació hem utilitzat:

- React + TypeScript + Vite
- Tailwind CSS
- Components animats de [React Bits](https://reactbits.dev)
- Desplegament automàtic amb GitHub Actions a GitHub Pages

## Estructura principal

- `src/data/corether.ts` — Dades de l'empresa, especialitats, equip i contacte
- `src/components/` — Seccions de la web (Hero, Empresa, Especialitats, Equip, Metodologia, Contacte)
- `src/components/reactbits/` — Components visuals i animacions
- `public/assets/` — Logotips i recursos estàtics
- `.github/workflows/deploy.yml` — Workflow de publicació a GitHub Pages

## Executar en local

Cal tenir Node.js instal·lat:

```bash
npm install
npm run dev
```

Per comprovar la versió compilada abans de pujar canvis:

```bash
npm run build
npm run preview
```

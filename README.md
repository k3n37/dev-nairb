# Dev Nairb Portfolio

Personal portfolio application focused on systems engineering domains and flagship projects.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion

## Run Locally

Prerequisites:
- Node.js 18+

1. Install dependencies:
```bash
npm install
```
2. Create local environment file:
```bash
cp .env.example .env.local
```
3. Start development server:
```bash
npm run dev
```
4. Open:
`http://localhost:3000`

## Scripts

- `npm run dev`: Start local dev server on port 3000
- `npm run build`: Production build
- `npm run preview`: Preview production build
- `npm run lint`: TypeScript type check
- `npm run clean`: Remove build output

## Project Structure

- `src/App.tsx`: Main UI composition and sections
- `src/constants.ts`: Domain/project content model
- `src/index.css`: Design system and global styles
- `src/lib/utils.ts`: Shared utilities

## Deployment

Build artifact:
```bash
npm run build
```

Then deploy the generated `dist/` folder to your preferred static hosting provider.

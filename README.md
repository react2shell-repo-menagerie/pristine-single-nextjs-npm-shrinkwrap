# single-nextjs-npm-shrinkwrap - PRISTINE

This project contains pristine versions of React/Next.js packages without any known vulnerabilities.

## Project Type
Next.js app with npm-shrinkwrap.json - shrinkwrap takes precedence and pins vulnerable version despite package.json fix

## Variant: pristine

### Dependencies
```json
{
  "nextVersion": "15.1.9",
  "reactVersion": "^19.0.0",
  "reactDomVersion": "^19.0.0"
}
```

## Testing

To check for vulnerabilities:
```bash
npm test
```

To apply fixes:
```bash
npm run fix
```

## Setup

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) with your browser.

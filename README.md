# Bendemen City Soccer

Responsive Dutch-language website for the Bendemen City Soccer initiative.

## Project

Bendemen City Soccer brings (young) adults who face challenges together through football, movement and social connection. The website explains the initiative, answers common questions and lets visitors prepare an application.

## Run locally

Static website; no build step or package installation is needed. Open `index.html` in a browser or run:

```bash
python3 -m http.server 8080
```

## Structure

- `index.html` — page structure, content, form and metadata
- `styles.css` — responsive visual design and accessible focus states
- `script.js` — mobile navigation, FAQ accordion and form handling
- `Bendemen City Soccer.png` — official logo, favicon and Apple touch icon

## Important: application delivery

The current signup form validates the fields in the browser and opens the visitor's default email application with the application details prefilled. The visitor must press Send. This static repository does not yet include a server endpoint or database, so applications are not stored automatically. Replace `contact@bendemen.com` in `index.html` if a different recipient address should be used.

Before launch, confirm the official recipient email, playing location and schedule. The site does not publish unverified dates or addresses.

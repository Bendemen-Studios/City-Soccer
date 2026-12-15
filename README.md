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

## Application delivery

The signup form sends submissions asynchronously to `info@bendemen.nl` through FormSubmit. Visitors stay on the website and receive an on-page success or error message. The recipient must activate the form by clicking the confirmation link in the first activation email from FormSubmit. Until activation, FormSubmit queues submissions temporarily; check the inbox and spam folder. FormSubmit is an external service and processes the submitted contact details to deliver the email.

The form uses FormSubmit spam protection and a honeypot field. No database or local copy of applications is maintained by this static website.

Before launch, confirm the playing location and schedule. The site does not publish unverified dates or addresses.

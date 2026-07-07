# Sarath Chandran — Portfolio

Angular 18 portfolio with SSR, light/dark theme, and frontend-only contact (EmailJS or mock).

## Development

npm install
npm start

Open http://localhost:3000. Contact uses mock mode by default.

## Contact form

| Mode | File | Behavior |
|------|------|----------|
| mock | environment.development.ts | Console log, no keys |
| emailjs | environment.ts | EmailJS send |

### EmailJS setup

1. https://www.emailjs.com/ — service + template
2. Template vars: from_name, from_email, subject, message
3. Copy IDs to src/environments/environment.ts (see environment.example.ts)

## Content

Edit src/app/data/portfolio.data.ts

## Build

npm run build

## Docker (SSR)

Build and run the production SSR server in a container:

```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

Or with Docker Compose:

```bash
docker compose up --build
```

Open http://localhost:3000

The container listens on port **3000** internally. Map any host port with `-p HOST:3000`.

**EmailJS in Docker:** Keys in `src/environments/environment.ts` are baked in at **build time**. Set valid `serviceId`, `templateId`, and `publicKey` before running `docker build`, or the contact form will not send email in the container.

## Assets

Put images and PDF in public/

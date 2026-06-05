# Slide Template Finder

Static web app for helping Salesforce employees find slide templates by search terms, tags, intent, format, and audience.

## Files

- `index.html`: page structure and analytics snippet
- `styles.css`: Salesforce-inspired visual styling
- `app.js`: template library data, search, filters, sorting, trending links, and tracking events
- `assets/`: logo, sparkle image, and font assets

## Editing Templates

Most future updates happen in `app.js` inside the `templates` array. Each template has:

- `name`
- `description`
- `intent`
- `format`
- `audience`
- `bestFor`
- `url`
- `tags`
- `keywords`

Add generous keywords so coworkers can find slides using natural search terms.

## Deploying

This is a static site. Netlify can deploy it directly from the repository root with no build command.

Recommended Netlify settings:

- Build command: leave blank
- Publish directory: `.`


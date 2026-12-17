# Royce Sharp, Fairway Home Mortgage

Static website for Royce Sharp (NMLS #279723), Manager of Community Lending at Fairway Home Mortgage in Birmingham, AL.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about.html` |
| VA Loans | `va-loans.html` |
| Loan Programs | `loan-programs.html` |
| First-Time Buyers | `first-time-buyers.html` |
| Calculators | `calculators.html` |
| FAQ | `faq.html` |
| Reviews | `reviews.html` |
| Contact | `contact.html` |

## Editing

The HTML files in the root are generated. Make changes in `src/`, then rebuild:

- `src/pages/` holds each page's content and its title and description.
- `src/partials/` holds the shared head, header (menu), and footer (disclosures).

```bash
python3 build.py
```

Styles are in `styles.css` and scripts (menu, calculators) in `script.js`. Both are edited directly.

## Images

- `images/royce-sharp.png`: headshot
- `images/fairway-logo.svg`: Fairway Home Mortgage logo, from fairway.com
- `images/birmingham-skyline-blur.jpg`: Birmingham skyline at dusk by Carol M. Highsmith, Library of Congress (public domain), blurred

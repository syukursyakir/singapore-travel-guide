# ST0501 CA2 Technical Checklist

This checklist maps the finished website to the specifications in
`SOC_AY2627_S1_ST0501_CA2.pdf`.

| Requirement | Evidence in this project |
|---|---|
| Home page named `index.html` | `index.html` |
| Exactly 9 pages for a 3-person team | 9 HTML files, with 3 pages assigned per member |
| One styling framework | Bootstrap 5.3.8 under `vendor/bootstrap/` |
| Responsive mobile, tablet and desktop layouts | Bootstrap breakpoints plus responsive rules in `styles.css` |
| Responsive navigation | Shared sticky navigation and mobile menu on all pages |
| HTML table | Responsive three-day schedule table in `itinerary.html` |
| Form with client-side validation | Required name, email, dates and interest checks in `contact.html` and `script.js` |
| Meaningful JavaScript DOM manipulation | Dynamic modal creation, fact injection, validation feedback, scroll progress and responsive menu |
| Consistent visual style | Shared teal/gold design tokens, cards, header and footer |
| External styling and scripts | `styles.css`, `script.js` and local Bootstrap files |
| Graphic size below 800 KB | All files in `images/` are individually below 800 KB |
| Accessible basics | Skip links, semantic headings, meaningful alt text, keyboard card controls and focus styles |
| No broken internal page links | Every navigation and internal CTA target exists |
| HTML and CSS validation | 0 W3C HTML errors across all pages; 0 W3C CSS errors |

## Demo talking points

1. Bootstrap is the single framework; custom CSS supplies the Singapore visual identity.
2. The itinerary table uses Bootstrap's responsive table and utility classes.
3. JavaScript creates and updates the card dialog through the DOM instead of only showing alerts.
4. The form combines HTML constraint validation with JavaScript validation for the checkbox group.
5. Images are local, optimized and usable offline.
6. Facts link to official sources such as Visit Singapore, NParks, Gardens by the Bay, Marina Bay Sands and UNESCO.

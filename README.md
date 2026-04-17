# Profile Card — Stage 1B

A semantic, accessible, and responsive profile card built with 
HTML, CSS, and Vanilla JavaScript.

**Live URL:** https://stage-1b-tau.vercel.app/
**GitHub Repo:** https://github.com/shugaglow/Stage-1b.git

---

## How to Run Locally

No installation or build tools needed.

1. Clone the repository:
```bash
   git clone https://github.com/your-username/profile-card.git
```

2. Navigate into the folder:
```bash
   cd profile-card
```

3. Open `index.html` in your browser:
   - Double-click `index.html` in your file explorer
   - Or if you use VS Code, right-click `index.html` → **Open with Live Server**

That's it — no npm install, no build step.

---


## Features

- Live epoch timestamp updating every second
- Responsive layout (mobile / tablet / desktop)
- Social links opening in new tabs safely
- Hobbies and dislikes as distinct lists
- Semantic HTML throughout

---

## All data-testid Attributes

| Element | data-testid |
|---|---|
| Card root | `test-profile-card` |
| Name | `test-user-name` |
| Bio | `test-user-bio` |
| Timestamp | `test-user-time` |
| Avatar | `test-user-avatar` |
| Social links container | `test-user-social-links` |
| Twitter link | `test-user-social-twitter` |
| GitHub link | `test-user-social-github` |
| LinkedIn link | `test-user-social-linkedin` |
| Hobbies list | `test-user-hobbies` |
| Dislikes list | `test-user-dislikes` |

---

## Accessibility Notes

- Avatar has descriptive `alt` text
- `aria-live="polite"` on timestamp so screen readers 
  announce updates without interrupting the user
- Social links have `aria-label` for screen readers
- Hobbies and dislikes sections use `aria-labelledby` 
  connecting each section to its heading
- All links are keyboard focusable with visible focus rings
- Color contrast meets WCAG AA throughout
- `rel="noopener noreferrer"` on all external links 
  for security

---

## Known Limitations

- Profile data is hardcoded — no backend or editable fields
- Timestamp updates every second which may be excessive 
  for some screen reader users
- No dark mode support yet

---

## Testing Notes

To verify all required elements exist, paste this into 
your browser's DevTools Console:

```javascript
const testIds = [
  "test-profile-card",
  "test-user-name",
  "test-user-bio",
  "test-user-time",
  "test-user-avatar",
  "test-user-social-links",
  "test-user-social-twitter",
  "test-user-social-github",
  "test-user-social-linkedin",
  "test-user-hobbies",
  "test-user-dislikes"
];

testIds.forEach(id => {
  const el = document.querySelector(`[data-testid="${id}"]`);
  console.log(`${id}: ${el ? " FOUND" : " MISSING"}`);
});
```

All items should log FOUND.
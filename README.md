# Single Calculator

A simple single-page calculator built with HTML, CSS, and JavaScript.

Files:

- `index.html` — main page
- `styles.css` — styling
- `script.js` — logic (clicks + keyboard)

Usage:

- Open `index.html` in your browser.
- Buttons and keyboard both work. Keys supported: digits, `.`, `+ - * /`, `%`, `Enter` to evaluate, `Backspace` to delete, `Escape` to clear.
 - Open `index.html` in your browser.
 - Buttons and keyboard both work. Keys supported: digits, `.`, `+ - * /`, `%`, `Enter` to evaluate, `Backspace` to delete, `Escape` to clear.
 - There's a "Show result in Ge'ez" toggle (enabled by default). When on, integer results will be displayed using Ethiopian Ge'ez numerals; the Arabic numeric result appears underneath for reference. Decimal results show the integer part in Ge'ez followed by the fractional part in Arabic digits.

Open quickly from PowerShell (Windows):

```powershell
cd "c:\Agentic AI"; start index.html
```

Notes:

- Expression validator allows digits, parentheses, `+ - * /` and `.`. Percent (`%`) is interpreted as division by 100 (e.g. `50%` => `0.5`).
- The implementation uses a minimal safe evaluation approach. Avoid pasting untrusted expressions into the input if you modify the code.

# Personal Portfolio (Static)

A minimalist, responsive personal portfolio built with plain HTML, CSS, and JavaScript.

Files added:
- `index.html` — main page with hero, about, skills, projects, and contact sections.
- `style.css` — minimalist modern styling, responsive with Grid/Flexbox, and fade-in animations.
- `script.js` — IntersectionObserver for fade-ins, smooth scroll, mobile nav toggle, and contact form handler.

Preview locally in VS Code

Option 1 — Live Server (recommended):
1. Install the "Live Server" extension in VS Code.
2. Right-click `index.html` and choose "Open with Live Server". The page will open in your browser and hot-reload on changes.

Option 2 — Simple local server (PowerShell):

If you have Python installed, run in the project folder (PowerShell):

```powershell
# from the project root where index.html is located
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Option 3 — Open file directly:
- Double-click `index.html` in your file explorer to open in the browser. (No live reload, some relative features like fetch may be restricted.)

Notes & next steps
- Replace placeholder text, project images, and links with your real content.
- Add your logo: copy your PNG into the project at `assets/tesfa-logo.png`. Example PowerShell commands (run from the project root in PowerShell):

```powershell
New-Item -ItemType Directory -Force -Path .\assets
Copy-Item -Path 'C:\Users\12345\Desktop\Tesfa-Logo\ChatGPT Image Nov 1, 2025, 05_58_35 PM.png' -Destination .\assets\tesfa-logo.png
```

- If you want, I can add responsive images, an accessible skip link, or a form backend.

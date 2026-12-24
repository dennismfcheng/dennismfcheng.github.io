# Dennis Cheng — professional portfolio

Static, responsive, dependency-free website for GitHub Pages. No Node.js build, backend, analytics or contact form service required.

## Review before publishing

1. Review every statement in index.html and confirm your professional positioning, availability, project status, educational credential and permission to describe client projects.
2. Edit assets/config.js with your PUBLIC professional email, LinkedIn and GitHub URLs. Example syntax:
   - email: "you@example.com"
   - linkedin: "https://www.linkedin.com/in/your-profile/"
   - github: "https://github.com/your-username"
   - resume: "assets/resume.pdf"
3. If publishing a résumé, place a public-safe copy under assets/resume.pdf. Remove private addresses, phone numbers or other details you do not want published. Do not link a filename that is absent.
4. Career entries name selected employers and clients. Confirm that those references are suitable for public sharing. Illustrative graphics are conceptual, not actual client screenshots. Review the public repo's entire contents, including Git history.

## Preview locally

From the extracted directory:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. You can also open index.html directly.

## Publish with GitHub Pages

1. Sign in to GitHub and create a **public** repository named YOUR-USERNAME.github.io (replace YOUR-USERNAME with your actual GitHub username).
2. Upload the contents of this directory (index.html, assets/, cases/, insights/, labs/, notes/, profile/, .nojekyll, .gitignore, README.md) at the repository root, not nested inside another folder.
3. Open Settings → Pages → Build and deployment. Set Source to Deploy from a branch; select main and /(root), then Save.
4. Check Settings → Pages for the published URL, typically https://YOUR-USERNAME.github.io. Deployment may take several minutes.

Official guide: https://docs.github.com/en/pages/quickstart

### Git command-line option

Create the empty public repository first, then from this extracted directory:

```bash
git init -b main
git add .
git commit -m "Launch professional portfolio"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

Configure Pages in Settings as above. To update content, edit files, commit and push again.

## File structure

- index.html — all biography, capability descriptions, project case studies, navigation and metadata
- cryptography-skills.html — interactive Cipher Patrol cryptography demo (self-contained, runs in the browser)
- assets/cipher-patrol.mp4 / assets/cipher-patrol-poster.webp — cryptography animation and poster shown at the top of the homepage
- assets/styles.css — desktop and mobile layout, colors, conceptual diagrams
- assets/config.js — contact link configuration
- assets/app.js — responsive navigation, project filters and contact links
- assets/favicon.svg — original initials icon
- labs/ — planned applied security engineering lab briefs
- notes/ — research notebook templates for cryptography, architecture and governance
- .gitignore — basic exclusions for local sensitive artifacts
- .nojekyll — serve static files without Jekyll processing


## Portfolio content

The homepage links six skill areas to work examples. BT Hong Kong and SITA have separate entries. Career summaries use functional descriptions where titles differ between résumés. Review the names, project scope and contact details before launch. The profile folder contains a separate GitHub profile introduction. Add the live Pages URL there after publishing.


## Theme

Navy, blue, violet, white and amber. The previous green/mint theme was replaced on 2026-12-24, and the Cipher Patrol cryptography skills demo was added at the top of the homepage.

## AI animation

- assets/ai-helps-business.mp4 — 30-second silent animation for desktop/tablet
- assets/ai-helps-business-mobile.mp4 — mobile large-caption version, selected automatically on small screens

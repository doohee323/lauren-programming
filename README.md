# Lauren's Lab

Learning to build for the web &mdash; from zero, aimed at UX.

---

## Start here

**1. Open this folder in VS Code.**
File &rarr; Open Folder &rarr; pick `lauren-programming`.

**2. Click `Go Live`** at the bottom right of the window.

Chrome opens by itself. If you don't see that button, install the
**Live Server** extension first &mdash; VS Code will probably offer to,
because this project asks for it.

hiiii

**3. Go to the course:**

```
http://localhost:5500/learn/
```

That's it. Chapters down the left, in order. Each one has the thing to
try at the top and what to do underneath.

Stuck on any of this? &rarr; [docs/02-setup.md](docs/02-setup.md)

---

## What's in here

### `learn/` &mdash; the course

Every chapter in order, with the reading and the demo on one page. This
is the way through. Everything else is the same material, reachable on
its own.

### The demos

Each folder is one self-contained page: one HTML file with its CSS and
JavaScript inside it. Nothing to install, nothing that depends on
anything else. Open one, change it, reload.

| Folder | |
|---|---|
| `00-roles/` | HTML, CSS and JS, switched off one at a time |
| `00-devtools/` | Chrome DevTools, on a page built to be taken apart |
| `00-css/` | box model, flexbox, colour and type &mdash; with sliders |
| `17-kinds-of-app/` | web, native, PWA &mdash; and what each costs you |
| `16-who-does-what/` | the people on a project, and who to ask about what |
| `00-start/` | write your name, change a colour |
| `01-button/` | click it and something changes |
| `02-darkmode/` | a button that remembers |
| `03-list/` | many things at once |
| `04-accordion/` | open one thing, hide the rest |
| `05-modal/` | a box that takes over |
| `15-version-control/` | Git and GitHub &mdash; why they exist |
| `06-eventloop/` | why a page freezes |
| `07-network/` | your tap and the server |
| `08-rendering/` | CSS to pixels, and the 16ms budget |
| `09-state/` | what survives a reload, and what doesn't |
| `12-templates/` | turning data into a page &mdash; and the hole it opens |
| `13-where-drawn/` | server or browser, and why Ajax changed everything |
| `10-frameworks/` | one cart three ways, and where the names came from |
| `14-packaging/` | what "the build" is, and why a one-word fix takes a day |
| `11-perception/` | the same wait, four ways |
| `playground/` | break things on purpose |

The numbers are the order they were written, not the order to do them
in. `learn/` has the right order.

### `docs/` &mdash; the writing on its own

| | |
|---|---|
| [Why](docs/01-why.md) | why code in the age of AI, and how the web works &mdash; *lesson plan* |
| [Setup](docs/02-setup.md) | install everything, get live reload running |
| [Practice 1](docs/03-practice.md) | build it &mdash; stages 1 to 4 |
| [Practice 2](docs/05-howitworks.md) | how it actually works &mdash; stages 5 to 14, then AI |
| [GitHub](docs/04-github.md) | publishing setup &mdash; *for Dad* |

Readable in the browser at `/docs/` once the server is running, which
is nicer than reading the raw files.

---

## One borrowed library

`vendor/mermaid.min.js` draws the diagrams in the documents. It's
committed rather than loaded from a CDN, so the course still works
with the wifi off &mdash; same reason the markdown renderer in
`docs/markdown.js` is hand-written.

It's the only third-party file in the repository. Everything else is
written here.

## Editing

Open any `index.html` in VS Code and change it. With `Go Live` running,
the page updates as you save. There is **no build step** &mdash; the file
you edit is the file the browser reads. (Why that's unusual:
`14-packaging/`.)

Files are formatted on save, so don't worry about spacing.

## If something breaks

**Nothing opens.** Is `Go Live` running? It should be on port 5500 &mdash;
the bottom bar of VS Code tells you. If something else is already using
that port it'll pick another one, so check there before assuming.

**A page is blank.** Open DevTools (`F12`) and look at the Console tab.
A red line names the file and the line number. `00-devtools/` covers
how to read it.

**You broke something and can't undo it.** Nothing here is precious.
Ask, or get a clean copy of that one file from GitHub.

---

## Publishing &mdash; for Dad

Setup, pushing and GitHub Pages: [docs/04-github.md](docs/04-github.md)

Once Pages is on, the course is live at
`https://doohee323.github.io/lauren-programming/learn/` &mdash; which is the
version worth opening on a phone.

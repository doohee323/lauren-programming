# Session 2 &middot; Setting Up

> **Goal:** change one line of code and watch the screen change by itself

Follow this top to bottom. Nothing here requires the Terminal.

---

## First &mdash; what these tools are for

You're about to install a few things. Before you do, here's the shape
of it, so none of the names are a surprise.

```mermaid
flowchart TD
  E["✏️ <b>Editor</b><br/>VS Code<br/><i>where you write the words</i>"]
  L["<b>Live Server</b><br/><i>serves the folder at an<br/>http:// address, and reloads<br/>the browser when you save</i>"]
  B["🌐 <b>Browser</b><br/>Chrome<br/><i>turns those words<br/>into a screen</i>"]
  D["🔍 <b>DevTools</b><br/><i>opens the screen back up<br/>so you can see why</i>"]
  E --> L --> B --> D
  D -.->|"now you know what to change"| E
  style E fill:#fdeceb,stroke:#e0594b,stroke-width:2px
  style B fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

That loop is the whole job. Everything you install exists to make one
lap of it faster.

**The editor** is just a text box that knows about code. It colours
things, lines them up, and tells you when a bracket is missing. It
does not run anything.

**The browser** is what actually runs it. Your file is instructions;
Chrome is the thing that follows them and draws the result.

**Live Server** sits between the two. You could open a file straight
from your folder, and for a while it would work &mdash; but the browser
treats a file opened that way as a loose document rather than a real
page, and some things simply refuse to run. Live Server gives your
folder a proper `http://` address, which is what a browser expects.
Its second job is the one you'll notice: it reloads Chrome every time
you hit save, so you stop reaching for the refresh button.

**DevTools** is built into Chrome already &mdash; nothing to install. It's
how you look inside a page that's already running: what's actually
there, what's broken, why the spacing is wrong. It gets its own
chapter, because you'll live in it.

**Prettier** tidies your indentation when you save. Small thing. It
removes an entire category of argument with yourself.

**Git** is the odd one out. It isn't about making pages at all &mdash;
it's what lets you undo a bad day's work and copy this project onto a
different computer. You need it installed now to get the project down;
what it actually *is* gets a chapter of its own later.

### One more, and it's not installed

| | | |
|---|---|---|
| **[Excalidraw](https://excalidraw.com/)** | a sketching whiteboard | open the site, start drawing. No account, nothing to download |

Before you build a screen, draw it. Boxes and arrows &mdash; what's at the
top, what happens when this is tapped, where it goes next. Five
minutes of that saves an hour of building the wrong thing.

Everything it draws comes out looking hand-sketched, on purpose. A
tidy mockup makes people argue about the colour of a button; a rough
one makes them ask whether the button should be there at all. That's
the better question, and this is the stage to be asking it.

Keep the tab open while you work through this course.

---

## What you are installing

Two things you download:

| | What it is | Why |
|---|---|---|
| **Google Chrome** | a browser | the best built-in tools for inspecting a page |
| **Visual Studio Code** | a text editor | where you write and run everything |

Plus one that installs itself when you need it:

| | What it is | Why |
|---|---|---|
| **Xcode Command Line Tools** | Apple's developer basics, including **Git** | needed to copy the project down from GitHub |

You don't download that one. The first time you use Git, macOS pops up
a box offering to install it &mdash; click **Install** and wait. It's a
few hundred MB, so it takes a few minutes. Step 3 tells you exactly
when this happens.

> You do **not** need the full Xcode app from the App Store. That's
> many gigabytes and you will never open it. The command line tools
> are a separate, much smaller thing.

No Node, no npm, no build tools. You don't need them,
and every extra thing you install is one more thing that can break.

> **No AI in the editor yet &mdash; that's deliberate.** You'll switch to
> Grok Build (the editor that used to be called Cursor) at Stage 5,
> once the fundamentals are in place. It imports your VS Code settings
> when you get there, so nothing you set up now is wasted.

---

## 1. Install Chrome

Skip if you already have it.

1. Go to <https://www.google.com/chrome>
2. Download, open the `.dmg`, drag Chrome into **Applications**

---

## 2. Install VS Code

1. Go to <https://code.visualstudio.com>
2. Click the big download button (it detects your Mac automatically)
3. Unzip it, drag **Visual Studio Code** into **Applications**
4. Open it

> macOS may say the app was downloaded from the internet.
> Click **Open**. That's expected.

---

## 3. Get the project onto your Mac

The project lives on GitHub, here:

```
https://github.com/doohee323/lauren-programming
```

**Cloning** means copying it down to your own machine. That copy is
yours &mdash; you can break it freely, and nothing you do touches the
original.

Open **Terminal** (`Cmd + Space`, type `terminal`, Enter) and type
these one line at a time:

```bash
cd ~/Documents
```

```bash
git clone https://github.com/doohee323/lauren-programming.git
```

```bash
cd lauren-programming
```

```bash
code .
```

That's it. Here's what each line actually said:

| Line | In plain words |
|---|---|
| `cd ~/Documents` | go to my Documents folder (`~` means *my home folder*) |
| `git clone ...` | download this project from GitHub into a folder here |
| `cd lauren-programming` | now go inside the folder it just made |
| `code .` | open this folder in VS Code (`.` means *the folder I'm in*) |

> **`code .` not working?** VS Code needs to add that shortcut once.
> In VS Code press `Cmd + Shift + P`, type `shell command`, and pick
> **Shell Command: Install 'code' command in PATH**. Then try again.
>
> Or just skip it &mdash; open VS Code and use `File -> Open Folder...`
> to pick the folder you cloned.

> **A box may appear saying it needs to install command line developer
> tools.** That's macOS asking to install Git. Click **Install**, wait
> for it to finish, then run the clone again. This happens once, on a
> Mac that has never used Git.

> **It may ask you to sign in to GitHub.** Reading this project doesn't
> need an account &mdash; it's public. You'll only need to sign in when you
> start pushing your own changes back up.

If you see a file list on the left with `index.html` and folders like
`01-button`, it worked.

> **Why the Terminal, and not a menu somewhere?** Because from here on,
> almost every instruction you read online will be written as commands
> rather than menu clicks. Four lines today is a cheap way to make that
> window stop looking scary &mdash; and nothing above needed you to
> understand it, only to type it.

### Opening it again later

Once it's on your Mac, you don't clone it again. Just:

```
File  ->  Open Recent
```

or `File -> Open Folder...` and pick the `lauren-programming` folder.

### If a popup appears in the corner

VS Code will probably ask **"Do you want to install the recommended extensions?"**

Click **Install**.

That installs the two things below. If the popup never shows up,
install them by hand — click the blocks icon in the left bar
(**Extensions**) and search for each name:

| Extension | What it does |
|---|---|
| **Live Server** | reloads the browser for you when you save |
| **Prettier** | cleans up your indentation automatically |

---

## 4. Go live

1. Click `index.html` in the file list to open it
2. Look at the **bottom right** of the VS Code window
3. Click **`Go Live`**

Chrome opens by itself and shows your project.

> **No `Go Live` button?**
> Make sure a file is actually open first.
> Still missing: right-click an HTML file &rarr; **Open with Live Server**.

---

## 5. The part that matters

Put **VS Code on the left, Chrome on the right**, side by side.

> Hold down the green button at the top of a window
> to snap it to half the screen.

Now:

1. Open `00-start/index.html`
2. Find the line that says `Hi, Lauren`
3. Change the text
4. **Watch the Chrome window**

It changed. You didn't save. You didn't reload.

That loop — **change it, see it, change it again** — is the whole job.
Everything else in this course is detail.

---

## 6. How the folder is laid out

```
lauren-programming/
|
|-- index.html        <- the list of everything you've built
|
|-- 00-start/         <- text and color
|-- 01-button/        <- click something, something happens
|-- 02-darkmode/      <- a button that remembers
|-- 03-list/          <- many things at once
|-- 04-accordion/     <- open one, hide the rest
|-- 05-modal/         <- a box that takes over
|-- 06-eventloop/ ... 11-perception/   <- practice 2 demos
|-- playground/       <- do whatever you want
|
`-- docs/             <- these documents (open /docs/ to read them)
```

Each folder holds a single `index.html`.
HTML, CSS, and JavaScript all live in that one file for now.

That's deliberate. Three separate files is one more thing to track
before you need it. We'll split them later when it starts to hurt.

Inside each file, the comments mark what to touch:

```html
<!-- like this -->
```
```js
// or like this
```

---

## 7. When it breaks

It will break. That's the job, not a sign you're bad at it.

### The page goes blank or looks wrong

In Chrome, press `F12` (or `Cmd + Option + I`) and click **Console**.

Red text is a message, not a scolding. On the right of it you'll see
`filename:42` — that means line 42 is where it went wrong. Start there.

### Red text is normal

Professionals see this dozens of times a day. Every single day.
An error means the computer is telling you exactly where it got stuck.
That's a gift. Silence would be worse.

### You broke something and don't know what

Do **not** delete the file and start over.

Press `Cmd + Z` a bunch of times. That's it. That's the fix.

---

## 8. Asking the computer a question

Put this anywhere in your JavaScript:

```js
console.log("got this far");
console.log(button);
```

It prints in Chrome's **Console** tab.

Two questions cover most debugging:

1. **Did my code even reach this line?**
2. **What is this value right now?**

`console.log` answers both. Use it constantly.

---

## 9. Saving your work to GitHub

Do this **with Dad** the first few times.

In VS Code, click the branch icon on the left bar (**Source Control**).
You'll see everything you changed.

1. Hit `+` next to the files you want to save
2. Type one line about what you did — `changed the button color`
3. Click **Commit**
4. Click **Sync Changes**

Once that's set up, your work gets a real web address.
You can open it on your phone and send the link to a friend.

> Setup for that lives in [04-github.md](04-github.md) — Dad handles it once.

---

## Checklist

- [ ] Chrome installed
- [ ] VS Code installed
- [ ] Project cloned from GitHub and open in VS Code
- [ ] Live Server and Prettier installed
- [ ] `Go Live` opens the project in Chrome
- [ ] **Edited a file and watched Chrome update by itself**
- [ ] Opened the Console and knows red text is normal

---

**Next &rarr;** [Session 3 &middot; Practice](03-practice.md)

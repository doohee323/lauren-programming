# GitHub Setup (for Dad)

> Everything here is written to be **run by you**, not automated.
> No command in this file has been executed.
>
> The remote is already set to `doohee323/lauren-programming`.

---

## 1. One-time: turn on Pages

On the repository page:

```
Settings  ->  Pages  ->  Build and deployment
    Source: Deploy from a branch
    Branch: main  /  (root)
    -> Save
```

A minute or two later it's live at:

```
https://doohee323.github.io/lauren-programming/
```

Each practice folder is reachable directly:

```
https://doohee323.github.io/lauren-programming/01-button/
```

> These are plain static files with no build step,
> so there's no Actions workflow to configure.

---

## 2. Pushing

```bash
git add .
```

```bash
git commit -m "set up practice environment"
```

```bash
git push
```

Pages picks it up within about a minute.
Progress shows in the repository's **Actions** tab.

---

## 3. Before handing it to her

### Visibility

On the free plan, Pages requires the repository to be **public** —
the code and the output are both on the open internet.

It's practice material, so there's nothing sensitive in it, but worth checking:

- no real name, school, or contact details in commits or page content
- the commit email is one you're fine exposing

GitHub's noreply address avoids the email question entirely:

```bash
git config user.email "<ID>+<username>@users.noreply.github.com"
```

### Giving her push access

Two options:

| Option | Notes |
|---|---|
| **VS Code's built-in GitHub sign-in** | simplest — click Sync, it opens a browser to authenticate |
| **SSH key** | more secure, more setup friction up front |

The built-in sign-in is fine to start with.

Cleaner than sharing your account: have her create **her own GitHub account**,
then invite her to this repository.

```
Settings  ->  Collaborators  ->  Add people
```

That way her commits are hers, and your credentials stay yours.

### Give her an undo

The thing beginners fear most is "did I just destroy everything?"

Tell her early that almost nothing is unrecoverable, and show her this once:

```bash
git reflog
```

```bash
git reset --hard <hash>
```

Knowing the escape hatch exists makes people braver about experimenting,
which is the whole point.

---

## 3b. Setting up her Mac

> **Push first.** Until you've pushed, the GitHub repository is empty
> and cloning gives her an empty folder. Section 2 has the commands.
> Confirm it worked by loading the repo page in a browser and seeing
> the files there.

What she needs from you, in order:

1. **The repository URL.** From the repo page, green **Code** button,
   HTTPS tab. Looks like:
   `https://github.com/doohee323/lauren-programming.git`
2. **Her own GitHub account**, invited as a Collaborator (above).
   Without the invite she can clone but not push.
3. **[02-setup.md](02-setup.md)**, which walks her through the rest.

She clones through VS Code's command palette &mdash; no terminal. The
steps are in her doc; you shouldn't need to drive.

### What will probably interrupt her

| What she sees | What it is | What to do |
|---|---|---|
| "install command line developer tools" | macOS has no Git yet | Install, wait, retry the clone |
| A GitHub sign-in page in the browser | VS Code authenticating | Sign in as **her**, not you |
| `Go Live` button missing | no file open yet | Open `index.html` first |

The first one is the one that stops people. It's a few hundred MB and
can take several minutes on slow wifi, and the clone fails until it
finishes. Worth warning her so she doesn't think she broke something.

### Two Macs, one repository

Once you're both working on it, you each have your own copy, and they
don't sync by themselves.

Before starting work on either machine:

```bash
git pull
```

If you both edit the same file before pulling, Git will ask one of you
to resolve a conflict. On a practice repo the simplest answer is
usually to let her version win &mdash; it's her work, and losing yours
costs nothing here.

The easiest way to avoid it entirely: **after the first session, treat
the repo as hers.** You read it; she writes to it.

---

## 4. The loop during lessons

```mermaid
flowchart LR
  E["✏️ <b>she edits code</b>"]
  L["<b>Live Server</b><br/><i>shows it instantly</i><br/>(constantly)"]
  C["<b>Commit + Sync</b><br/><i>(once or twice a day)</i>"]
  P["📱 <b>the Pages URL<br/>on her phone</b><br/><i>the payoff</i>"]
  E --> L --> C --> P
  P -->|"“what else can I put on this?”"| E
  style E fill:#fdeceb,stroke:#e0594b,stroke-width:2px
  style P fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

The arrow back is the whole point. The phone isn't the end of the loop
&mdash; it's what sends her back to the editor.

**Opening her own work on her phone is the strongest motivator available.**
Tell her early that she can send the link to a friend.

---

## 5. If Pages doesn't show up

| Symptom | Likely cause |
|---|---|
| 404 on the root URL | branch or folder wrong in Settings &rarr; Pages |
| Old version showing | browser cache — hard reload with `Cmd + Shift + R` |
| Nothing after 5 minutes | check the **Actions** tab for a failed deploy |
| Styles missing | an absolute path somewhere — use relative paths like `01-button/` |

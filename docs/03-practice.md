# Session 3+ &middot; Practice

> **The rule of this course:**
> see the result first, learn only the syntax that result needs.
>
> Never the other way around.

---

## How this works

Most courses go one way. We go the other.

```mermaid
flowchart LR
  subgraph MOST["❌ Most courses"]
    direction LR
    M1["variables"] --> M2["types"] --> M3["if"] --> M4["loops"]
    M4 --> M5["functions"] --> M6["arrays"] --> M7["DOM"] --> M8["events"]
    M8 --> M9["✨ something<br/>on screen"]
  end
  subgraph OURS["✅ This course"]
    direction LR
    O1["✨ something<br/>on screen"] --> O2["“how do I make<br/>it do X?”"]
    O2 --> O3["learn<br/>exactly that"]
    O3 -.->|"next thing"| O1
  end
  style M9 fill:#fdeceb,stroke:#e0594b,stroke-width:2px
  style O1 fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

By the time anything appears on screen in the top row, you've quit.

So the chapters below are named after **things**, not concepts.
The syntax shows up when a thing needs it.

---

# Stage 1 &middot; Click it, something happens

**Folder:** [`01-button/`](../01-button/) &nbsp;&nbsp;[open it &rarr;](../01-button/)
**New syntax:** two lines, and that's all

Open `01-button/index.html` and read the bottom.

```js
const button = document.querySelector("#myButton");

button.addEventListener("click", () => {
  document.body.classList.toggle("night");
});
```

That's it. Three ideas:

| Code | In plain words |
|---|---|
| `querySelector("#myButton")` | grab the thing labeled `myButton` |
| `addEventListener("click", ...)` | when it gets clicked, run this |
| `classList.toggle("night")` | stick a label on, or peel it off |

The CSS does the actual visual work:

```css
body.night { background: #1c1b19; }
```

> **Why this matters:**
> "toggle a class, let CSS react" is how a huge share of real
> interface code works. Menus, modals, tabs, accordions — same move.

### Do these

1. Change what the heading says when you click
2. Make the button change its own text too
3. Add a second button that puts the page back
4. Make the background fade slower (look for `transition`)

### Three bits of punctuation, explained once

You'll pick these up by using them, so don't try to memorise them now.
But you shouldn't have to wonder either &mdash; here they are.

| | What it is |
|---|---|
| `const x = ...` | makes a name for a value. `const` means you won't point that name at something else later |
| `"#id"` | the `#` means *find the thing whose id is this*. A `.` would mean a class instead |
| `() => { ... }` | a function with no name &mdash; a block of work you hand to something else to run later |

That last one is worth a second look, because it's everywhere:

```js
button.addEventListener("click", () => {
  // this part runs later, when the click actually happens
});
```

You're not running that code. You're handing it over and saying *"run
this when someone clicks."* The `=>` is just the short way to write
"here's a block of work."

If any of this still feels fuzzy, that's fine &mdash; and asking is
always better than wondering.

---

# Stage 2 &middot; A button that remembers

**Folder:** [`02-darkmode/`](../02-darkmode/) &nbsp;&nbsp;[open it &rarr;](../02-darkmode/)
**New syntax:** variables, `if`, true/false

Reload the page after you toggle it. It remembers. Here's why:

```js
const isDark = document.body.classList.contains("dark");

if (isDark) {
  toggle.textContent = "Go light";
} else {
  toggle.textContent = "Go dark";
}

localStorage.setItem("mode", isDark ? "dark" : "light");
```

The syntax arrives **because the feature needs it**:

| You wanted | So you need |
|---|---|
| to know what state you're in | a **variable** (`const isDark`) |
| different text per state | an **if statement** |
| it to survive a reload | `localStorage` |
| a short either/or | `isDark ? "dark" : "light"` &mdash; a compact `if`: *condition ? this : that* |

### A UX note worth stopping on

The button says **"Go light"** when you're in dark mode — not "Dark mode."

A button label should say **what happens when you press it**,
not what you're currently looking at. Get this wrong and
everyone hesitates before clicking.

Go look at how three apps on your phone label their theme toggle.
Some of them get it wrong.

### Do these

1. Make it remember something else too (the heading text, say)
2. Add a third mode
3. Open DevTools &rarr; **Application** &rarr; **Local Storage** and watch the value change

---

# Stage 3 &middot; Many things at once

**Folder:** [`03-list/`](../03-list/) &nbsp;&nbsp;[open it &rarr;](../03-list/)
**New syntax:** arrays, loops, functions

The first real jump.

Until now you changed **one thing that was already on the page.**
Now the page starts empty and JavaScript builds it.

### The idea underneath

```mermaid
flowchart LR
  D["📃 <b>the data</b><br/><i>todos = [...]</i><br/>the only truth"]
  R["<b>render()</b><br/><i>wipe the list,<br/>draw it again</i>"]
  S["🖥 <b>the screen</b><br/><i>what you see</i>"]
  U["👆 <b>you click</b><br/><i>add · toggle · remove</i>"]
  D --> R --> S --> U
  U -->|"change the data,<br/>never the screen"| D
  style D fill:#fdeceb,stroke:#e0594b,stroke-width:2px
  style R fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

It's a circle, and it only turns one way. Every click changes the
**data**; the screen is redrawn from it afterwards. You never reach
in and edit the screen directly.

Keep the real information in **one place**, and whenever it changes,
**draw the whole screen again from it.**

That sounds wasteful. It isn't — and it saves you from the bug that
eats beginners alive: the screen saying one thing while the data says
another, because you remembered to update one and forgot the other.

Every big framework you'll meet later is an elaborate version of this
single idea. You're learning it now, in thirty lines, where you can see it.

### What shows up and why

| You wanted | So you need |
|---|---|
| to hold several things | an **array** &mdash; `todos` |
| to do the same thing to each one | a **loop** &mdash; `forEach` |
| to redraw on demand, from anywhere | a **function** &mdash; `render()` |
| each item to carry more than text | an **object** &mdash; `{ id, text, done }` |

Notice the order. You didn't learn arrays and then look for a use.
You wanted a list, and an array is what a list is made of.

### Read it in this order

Open `03-list/index.html` and go to the script at the bottom.

1. **`todos`** &mdash; the array. Change the starting items. Add a third.
2. **`render()`** &mdash; it empties the list, then rebuilds every row.
3. **`forEach`** &mdash; the same five lines run once per item. Two items or two hundred, the code is identical.
4. **the form** &mdash; `push` a new object onto the array, then `render()` again.

Every single thing that changes data ends the same way: `render()`.
Find all four places that call it.

### Two details worth stopping on

**`event.preventDefault()`** in the form.
Delete it and press Enter. The page reloads and your work vanishes.
That's the browser's default behavior for a form, and you're overriding it.

**`event.stopPropagation()`** on the remove button.
Delete it and click remove. The item gets deleted *and* toggled,
because the button sits inside the row and both click handlers fire.
Clicks travel outward through everything they're inside of.

```mermaid
flowchart BT
  subgraph LIST["&lt;ul&gt; the list"]
    direction BT
    subgraph ROW["&lt;li&gt; the row &mdash; click toggles it"]
      direction BT
      BTN["&lt;button&gt; remove<br/><i>you clicked here</i>"]
    end
  end
  BTN -->|"1. remove fires"| ROW
  ROW -->|"2. toggle fires too —<br/>you never clicked the row"| LIST
  style BTN fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

You clicked the innermost box, but the click keeps rising through every
box it sits inside. `stopPropagation()` is you saying **stop at step 1**.

> Remember this picture. In Stage 4 you'll meet the same thing from the
> other end &mdash; letting clicks rise on purpose, and asking afterwards
> which one you actually hit.

Break both on purpose. Watching it fail is how you'll remember them.

### Why every item has an `id`

Each item carries an `id`, and remove works by matching on it:

```js
todos = todos.filter((item) => item.id !== todo.id);
```

The obvious version matches on **position** instead &mdash; "remove the
item at index 2." That works until you remove more than one thing.
Take out index 1, and everything after it slides down a slot:
the thing that *was* at index 2 is now at index 1. Any handler still
holding the number 2 is now pointing at the wrong item.

An `id` never moves. Position does.

This is a real bug that shipped in the first draft of this file, and
it's one of the most common bugs in list code anywhere. Worth knowing
early: **when you need to point at a specific item, point at who it is,
not where it is.**

### Do these

1. Make the input reject duplicates &mdash; same text twice, ignore it
2. Add a **Clear finished** button (`filter` is already in the file, look at how remove uses it)
3. Make finished items sort to the bottom
4. Make it survive a reload &mdash; you already know `localStorage` from Stage 2

Number 4 is the real test. It needs nothing new, only combining two
things you've already done. If you can do it without help, Stage 3 is done.

### The UX question here

An empty list shows **"Nothing here yet."**

That's an *empty state*, and most beginner projects forget it.
A blank screen reads as broken. Something that says "nothing yet"
reads as working and waiting.

Go look at three apps you use. Delete everything in one of their lists.
What do they show you? Some of them do this really well.

---

# Stage 4 &middot; Real interface patterns

**This is the graduation stretch.**

**New syntax: none.** Everything here is `querySelector`,
`addEventListener`, `classList`, and `forEach` &mdash; all of it from
Stages 1 to 3.

What changes is what you're paying attention to. Up to now, "it works"
was the goal. From here, "it works" is the starting line.

---

## The two that count

| Folder | Pattern | The hard part |
|---|---|---|
| [`04-accordion/`](../04-accordion/) | Accordion | animating a height you don't know in advance |
| [`05-modal/`](../05-modal/) | Modal | keyboard and focus |

Build these two with your own hands and you've graduated.

### Read this before you open those folders

Both folders already contain a finished version. **Don't read them yet.**

1. Build your own first, in a new folder, badly
2. Get it working
3. *Then* open the finished one and compare

If you read that one first you'll copy it, and copying teaches you much less.
Getting stuck is the part that actually works. The finished version is
there to answer "how would someone else have done this," which is only
a useful question after you've done it yourself.

### Also worth building

Not required, but each one teaches something the two above don't.

| Pattern | What's new | The UX question |
|---|---|---|
| **Tabs** | one active at a time | how do you show which one is active? |
| **Toast** | disappears on its own | how long before it goes? |
| **Form validation** | checking input | show the error while typing, or on submit? |
| **Scroll reveal** | reacting to scroll | delightful, or annoying? |

---

## Accordion &mdash; `04-accordion/`

### Two things worth stealing from the finished version

**The header is a real `<button>`, not a `<div>`.**

Press Tab until it's focused, then press Enter. It works, and nobody
wrote code for that. A `<div>` would need `tabindex`, a `keydown`
handler, and a role before it behaved the same way. Use the element
that already does the job.

**You can't animate `height: auto`.**

This is a genuinely annoying browser fact and everyone hits it. The
trick in the file animates grid rows instead:

```css
.panel-body     { display: grid; grid-template-rows: 0fr;
                  transition: grid-template-rows 0.25s ease; }
.panel-body.open { grid-template-rows: 1fr; }
```

The inner element needs `min-height: 0` or it refuses to shrink.
Delete that line and watch what happens &mdash; worth seeing once.

### The state lives in the DOM

There's no `let isOpen = false` anywhere. The code asks the page:

```js
const isOpen = trigger.getAttribute("aria-expanded") === "true";
```

One source of truth instead of two. This is the same lesson as
`render()` in Stage 3, in a different shape: **two copies of the same
fact will drift apart, and then you have a bug you can't see.**

The attribute does double duty &mdash; it drives the CSS *and* it's what
a screen reader reads to say "collapsed" or "expanded."

### The UX question

The checkbox at the top switches between "one open at a time" and
"as many as you like." Flip it and feel the difference.

There's no universal right answer. If people need to **compare**
two sections, closing one for them is infuriating. If the sections
are unrelated, keeping them all open is clutter.

Go find three real accordions. Which did each one choose, and were
they right?

---

## Modal &mdash; `05-modal/`

Opening a box is easy. Here is everything else, and this is why a modal
is the graduation test.

| What | Why it matters |
|---|---|
| Focus moves **into** the dialog on open | otherwise a keyboard user is still outside it |
| Focus **returns** to the opener on close | the single most common modal bug |
| **Escape** closes it | people expect it, and feel trapped without it |
| Clicking the backdrop closes it | but only the backdrop, not the box |
| Tab **cycles inside** | otherwise you tab off into the page behind |
| Page behind doesn't scroll | otherwise the background slides around under you |

### The one line people always miss

```js
let lastFocused = null;          // before opening
lastFocused = document.activeElement;
...
if (lastFocused) lastFocused.focus();   // on close
```

```mermaid
sequenceDiagram
  participant B as 🔘 The button<br/>you started from
  participant P as The page
  participant M as 🖼 The modal
  B->>P: you press Enter
  Note over P: lastFocused =<br/>document.activeElement
  P->>M: hidden = false
  Note over M: only now can it take focus
  P->>M: cancelBtn.focus()
  Note over M: Tab cycles in here only
  M->>P: you press Escape
  P->>B: lastFocused.focus()
  Note over B: you are exactly<br/>where you left off
```

The dotted step matters: `hidden = false` **before** `focus()`. Swap
them and the modal still looks perfect, but focus never moves &mdash; you
cannot focus a hidden element, and it fails silently.

Without the return trip at the end, closing a modal dumps focus back at
the top of the page.
A mouse user never notices. Someone using a keyboard loses their place
completely and has to tab all the way back.

**Test it yourself:** open the modal with Tab and Enter, never touching
the mouse, then close it with Escape. Focus should land back on the
button you started from.

### The order of operations in `openModal`

Look at the first two lines:

```js
backdrop.hidden = false;                                    // 1
requestAnimationFrame(() => backdrop.classList.add("open")); // 2
...
cancelBtn.focus();                                          // 3
```

That's the ordering from the diagram above, in actual code. Swap 1 and
3 and the modal still *looks* perfect &mdash; but `focus()` silently does
nothing, with no error and no warning.

This bug was in the first draft of this file, and it took three wrong
fixes to find, because every version looked identical on screen.

> **The lesson:** anything that only affects the keyboard is invisible
> until you test with the keyboard. So test it the way the person who
> needs it will &mdash; hands off the mouse, start at Tab.

### `event.target` &mdash; what did you actually click?

```js
backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) closeModal("clicked outside");
});
```

The backdrop covers the whole screen *including* behind the box. Without
that check, clicking inside the modal closes it &mdash; which feels broken.

`event.target` is the exact thing under the pointer. This is the same
bubbling behavior you met as `stopPropagation` in Stage 3, handled from
the other end.

### The UX question

Modals interrupt. That's the whole point, and it's also the problem.

A modal is right for something **destructive and irreversible** &mdash;
"delete this permanently?" It's wrong for anything someone can undo,
and it's wrong for a newsletter signup four seconds after arriving.

Count how many modals you hit in a day. How many deserved to be one?

---

## For anything you build here, in order

1. Find three real apps that do it. Screenshot them.
2. Write down what they do differently.
3. Build it badly.
4. Then make it feel good.

Step 4 is where UX lives. Everyone can get a modal to open. Making it
feel right &mdash; the timing, what Esc does, where focus lands afterward &mdash;
is the part worth something.

### Graduation checklist

Your own accordion and modal, where:

- [ ] everything works by keyboard alone, no mouse at all
- [ ] focus returns to the right place after the modal closes
- [ ] Escape closes the modal
- [ ] clicking inside the modal does **not** close it
- [ ] you can explain why the accordion header is a `<button>`
- [ ] you made a deliberate choice about one-open-at-a-time, and can say why

When that's done, Stage 5 starts.

---

---

# You've graduated

Accordion and modal, built with your own hands. That was the deal.

Two things happen next, in this order:

1. **[How it actually works](05-howitworks.md)** &mdash; the layer underneath
   everything you just built. Why the browser behaves the way it does.
2. **Coding with AI** &mdash; at the end of that document.

The order matters for the same reason it mattered the first time.

---

**Back to** [Session 1](01-why.md) &middot; [Session 2](02-setup.md)

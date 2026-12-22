# Practice 2 &middot; How It Actually Works

> You've built things. Now find out what was going on underneath.
>
> **Nine demos, each one a thing you can see happen.** Everything here
> explains behaviour you have already run into.

---

## Why bother

You can build a modal. So why learn what a browser does with it?

Because the questions you'll be asked are not "can you build this" &mdash;
they're **"can we build this, and what will it cost?"** Answering those
needs a model of what's expensive and what's free.

Three things change once you have it:

- You can tell the difference between *slow* and *badly handled*
- You can propose an alternative instead of just hearing "no"
- You stop designing things that are accidentally expensive

That last one is the quiet one. Most interactions that engineers push
back on were never deliberately expensive &mdash; the designer just didn't
know which side of a line they were on.

---

# Stage 5 &middot; One lane

**Folder:** [`06-eventloop/`](../06-eventloop/) &nbsp;&nbsp;[open it &rarr;](../06-eventloop/)

A browser tab runs your JavaScript on **one thread**. That same thread
also paints the screen and handles your clicks.

So there is no such thing as JavaScript running "in the background" of
a page. If your code is running, nothing else is.

```mermaid
flowchart LR
  subgraph BLOCKED["❌ One long job"]
    direction LR
    L1["JavaScript<br/><i>2 seconds, no breaks</i>"]
    L2["⏸ your click"]
    L3["⏸ the spinner"]
    L1 -.->|"waiting"| L2
    L2 -.-> L3
  end
  subgraph SLICED["✅ The same work, sliced"]
    direction LR
    S1["bit of JS"] --> S2["🎨 paint"] --> S3["bit of JS"]
    S3 --> S4["👆 your click"] --> S5["bit of JS"]
  end
  style L1 fill:#fdeceb,stroke:#e0594b,stroke-width:2px
  style L2 fill:#f3f0ea,stroke:#c9c2b8,stroke-dasharray:4 3
  style L3 fill:#f3f0ea,stroke:#c9c2b8,stroke-dasharray:4 3
```

Both rows do **exactly the same amount of work.** In the top row
nothing else gets a turn until it's finished &mdash; your click and the
spinner are not cancelled, just stuck in the queue behind it.

### Do this

Open the demo and press **Block for ~2 seconds**, then immediately try
to type in the box.

Watch the spinner. It's animated by CSS, not JavaScript &mdash; so when it
freezes, you're watching the single lane get blocked.

Then press the sliced version. Same total work, chopped into pieces,
handing the lane back between each one. The page stays alive.

### What this explains

| You've seen | Now you know |
|---|---|
| A page that ignores clicks for a moment | something long is running on the lane |
| A spinner that freezes mid-spin | the freeze is in JavaScript, not the network |
| "It works on my machine" | their machine finished before the lane mattered |

### For design

A frozen interface and a slow interface look identical to a user, and
they are completely different bugs. Being able to say *"the spinner
itself is freezing"* points an engineer at the right problem
immediately.

---

# Stage 6 &middot; The round trip

**Folder:** [`07-network/`](../07-network/) &nbsp;&nbsp;[open it &rarr;](../07-network/)

This is the heart button from day one, built for real.

Your page and the server are different computers. Between a tap and a
confirmation there is a gap, and **you decide what lives in that gap.**

### Do this

Set the network to **slow**, then try both hearts.

The first waits for the server before filling in. Honest, and it feels
broken &mdash; you'll tap it twice.

The second fills instantly and tells the server afterwards. Now tick
**make it fail** and press it again: it fills, then rolls back.

### The trade

```mermaid
flowchart TD
  T["You tap the heart"] --> Q{Which approach?}
  Q -->|wait for the server| W["nothing happens yet"] --> W2["…300ms…"] --> W3["heart fills"]
  Q -->|assume it worked| O["heart fills at once"] --> O2["ask the server quietly"]
  O2 -->|it worked| O3["nothing more to do"]
  O2 -->|it failed| O4["put it back"]
  style O fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

| | |
|---|---|
| **wait for the server** | always truthful, often feels broken |
| **assume it worked** | feels instant, occasionally has to take it back |

The second is called an **optimistic update**, and it's what almost
every app you use does for likes, follows and favourites.

It's the right call when failure is rare and reversible. It's the
wrong call for a payment &mdash; nobody wants to see "purchased!" and then
have it withdrawn.

### For design

This is a question only you can answer: **what should the screen say
during the gap?** The engineer can build either. Which one is right
depends on how bad it is to be wrong, and that's a design judgement.

---

# Stage 7 &middot; How it gets drawn

**Folder:** [`08-rendering/`](../08-rendering/) &nbsp;&nbsp;[open it &rarr;](../08-rendering/)

Between your CSS and the pixels, there's a pipeline:

```mermaid
flowchart LR
  S["Style<br/><i>what colour,<br/>what size?</i>"] --> L["Layout<br/><i>where does<br/>it go?</i>"]
  L --> P["Paint<br/><i>draw the<br/>pixels</i>"] --> C["Composite<br/><i>stack the<br/>layers</i>"]
  style C fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

Changing something near the **start** of that chain makes the browser
redo everything after it. `transform` and `opacity` only touch the last
box, which is why they're cheap.

- **Layout** &mdash; working out where everything goes. Expensive: moving
  one element can move everything after it.
- **Composite** &mdash; sliding already-painted layers around. Cheap, and
  often not even on the main thread.

### Do this

Press **Measure** to see your actual frame times. Screens usually redraw
60 times a second, which gives about **16ms** per frame. Red bars are
frames that missed.

Then move the two balls. Same distance, same duration &mdash; but the red
one animates `left` (layout every frame) and the green one animates
`transform` (composite only).

On a fast Mac they look the same. Tick **add background work** and run
it again. Now the red one stutters and the green one doesn't, because
the green one isn't waiting for the blocked main thread.

### The rule of thumb

| Animate | Cost |
|---|---|
| `transform`, `opacity` | cheap |
| `left`, `top`, `width`, `height`, `margin` | expensive |

### For design

"Can this slide in?" is almost always cheap. "Can this push everything
else down as it grows?" is a different question, and the answer may
genuinely be no on a mid-range phone.

Knowing which you're asking for is the difference between a quick yes
and a long conversation.

---

# Stage 8 &middot; Where things live

**Folder:** [`09-state/`](../09-state/) &nbsp;&nbsp;[open it &rarr;](../09-state/)

Four counters. Same behaviour. The only difference is where the number
is kept &mdash; and that decides what survives.

### Do this

Press all four, then **reload**. Then open the page in a second tab.

| Kept in | Survives reload | Shared between tabs | Shareable as a link |
|---|---|---|---|
| a variable | no | no | no |
| the URL | yes | &mdash; | **yes** |
| `sessionStorage` | yes | no | no |
| `localStorage` | yes | yes | no |

### The two storages, properly

`sessionStorage` and `localStorage` look identical. They have the same
methods and the same five-line API:

```js
localStorage.setItem("theme", "dark");
localStorage.getItem("theme");      // "dark"
localStorage.removeItem("theme");
```

The difference is **how long it lives and who can see it**, and you
can't see that in one tab. So the demo has a section with two counters
and an **Open a second tab** button.

Put the tabs side by side and press **+1** on each:

- **localStorage** &mdash; the other tab's number changes *by itself*. One
  storage, shared by every tab on the site. It survives closing the
  browser entirely.
- **sessionStorage** &mdash; the numbers stay independent. Each tab gets its
  own, and it dies when that tab closes.

That live update isn't magic. The browser fires a `storage` event in
the *other* tabs when localStorage changes:

```js
window.addEventListener("storage", (e) => {
  // another tab changed something
});
```

There is no such event for sessionStorage &mdash; nothing to tell, because
nobody else can see it.

### Which one

| You want | Use |
|---|---|
| a preference that should stick (dark mode, language) | `localStorage` |
| a half-finished form, a wizard step | `sessionStorage` |
| something you'd want to *share as a link* | the URL |
| something that must follow the person to their phone | a server |

Or as one question at a time:

```mermaid
flowchart TD
  Q1{"Should someone be able to<br/><b>send it as a link?</b>"}
  Q2{"Must it follow you<br/><b>to your phone?</b>"}
  Q3{"Would it be <b>wrong</b> for this<br/>to still be here next week?"}
  URL["🔗 the URL"]
  SRV["☁ a server"]
  SESS["sessionStorage<br/><i>gone when the tab closes</i>"]
  LOC["localStorage<br/><i>stays until deleted</i>"]
  Q1 -->|yes| URL
  Q1 -->|no| Q2
  Q2 -->|yes| SRV
  Q2 -->|no| Q3
  Q3 -->|yes| SESS
  Q3 -->|no| LOC
  style URL fill:#fdeceb,stroke:#e0594b,stroke-width:2px
  style SRV fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

The last question is the one people skip. A half-finished form still
sitting there a week later isn't a feature &mdash; it's a surprise.

### It only stores text

This catches everyone once. Press **store a number and read it back**
in the demo:

```js
localStorage.setItem("count", 42);
localStorage.getItem("count");    // "42"  <- a string
```

Which is why Stage 2's dark mode checked `=== "dark"` and not
`=== true`. A stored `true` comes back as `"true"`, and `"false"` is a
*non-empty string*, so `if (stored)` is true even when it says false.

Objects are worse &mdash; they turn into `"[object Object]"` and the data is
simply gone. The fix is to convert explicitly:

```js
localStorage.setItem("user", JSON.stringify(user));
const user = JSON.parse(localStorage.getItem("user"));
```

### Seeing it yourself

`F12` &rarr; **Application** &rarr; **Storage** &rarr; Local Storage /
Session Storage. You can read, edit and delete values by hand.

That's the fastest way to tell apart two bugs that look identical from
the outside: *is it not saving, or is it reading it back wrong?*

### Before storing anything real

| Rule | Why |
|---|---|
| no passwords, no card numbers | any script on the page can read it; it isn't encrypted |
| assume it can vanish | private browsing, clearing history, the browser reclaiming space |
| it stays on one device | your phone and your laptop don't share it |
| ~5MB per site | fine for preferences, not for images |

### For design

This looks technical. It isn't.

Ever filtered a shop, clicked a product, pressed back, and lost your
filters? Someone kept that state in a variable instead of the URL.

Ever had a form ask you to start over because you opened a link in a
new tab? Someone used `sessionStorage` where the URL would have
worked.

Ever sent someone a link to "the thing you're looking at" and they got
a blank search page? Same cause.

**"Should this be in the URL?"** is a design question. It decides
whether your work can be bookmarked, shared, or recovered with the
back button &mdash; and it's much cheaper to ask before it's built.

---

# Stage 9 &middot; Turning data into HTML

**Folder:** [`12-templates/`](../12-templates/) &nbsp;&nbsp;[open it &rarr;](../12-templates/)

In Stage 3 you typed the list by hand. Real apps get data from
somewhere and build the HTML from it. There are three ways, and the
difference between them is not style &mdash; it's safety.

### Do this

Press **build it** on the first two cards. Same result, different code.

```js
// Way 1: gluing strings
html += '<div class="item">' + item.name + '</div>';

// Way 2: a template literal  (note the backticks)
html = items.map(item => `
  <div class="item">
    <div class="iname">${item.name}</div>
  </div>
`).join("");
```

> **Two new words there.** `map` is `forEach`'s cousin from Stage 3 &mdash;
> it runs over a list, but it *collects what each step returns* instead
> of throwing it away. So you get a list of HTML strings back, and
> `.join("")` glues them into one. The backtick string lets you drop a
> value straight in with `${...}`.

Way 2 is what most code you meet looks like. You can see the shape of
the HTML, and the values drop in with `${ }`.

### Now the part that matters

Press **a name with HTML in it**.

The product is called `<img src=x onerror="...">`. That isn't a
product name &mdash; it's instructions. And both of the ways above paste it
straight into the page, so **the browser runs it**.

The demo proves it: the tag gets injected and the code executes. On a
real site that code is running in someone else's browser, with their
login.

This has a name: **XSS**, and it's the most common security hole on the
web.

### The fix

Press the last button. Same evil name, different method:

```js
const div = document.createElement("div");
div.textContent = item.name;     // <- text stays text, always
```

The tag appears **as text on the page**, which is what it always was.
Nothing runs.

| Way | Use it when |
|---|---|
| string glue | almost never |
| template literal | the content is yours |
| `createElement` + `textContent` | anything a person typed |

Frameworks do the third one for you automatically. That's a large part
of why people use them &mdash; not convenience, but **not having to
remember**.

### For design

You will see this as a bug report that says "the review page looks
broken for one user." It usually means somebody typed a `<` in a
comment field.

Worth asking once, early: **"what happens if someone types HTML into
this field?"** It's a cheap question that occasionally prevents a very
expensive week.

---

# Stage 10 &middot; Who draws it

**Folder:** [`13-where-drawn/`](../13-where-drawn/) &nbsp;&nbsp;[open it &rarr;](../13-where-drawn/)

The same page can be built in two places: on the server before it's
sent, or in the browser after it arrives. You've been doing the second
one this whole time.

### Do this

Press **start both** and watch the left and right fill up. Then tick
**slow connection** and do it again.

**Server-rendered** &mdash; one trip:

```mermaid
flowchart LR
  A1["request"] --> A2["finished page"] --> A3["you see it"]
  style A3 fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

**Browser-rendered** &mdash; three trips:

```mermaid
flowchart LR
  B1["request"] --> B2["empty page"] --> B3["run JS"]
  B3 --> B4["ask for data"] --> B5["you see it"]
  style B5 fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

The left side appears in one step. The right side arrives **empty**,
then runs JavaScript, then asks for the data, then draws. On a slow
connection that gap is long and visible.

### What actually arrives

Press **show what the server sent**:

```html
<!-- server-rendered -->
<ul><li>Linen shirt — £48</li></ul>

<!-- browser-rendered -->
<div id="root"></div>
<script src="app.js"></script>
```

The second one is genuinely empty. Anything that reads the page
*without running JavaScript* &mdash; a search engine, the link preview in a
chat app &mdash; sees nothing at all.

### The trade

| | Server draws it | Browser draws it |
|---|---|---|
| first screen | fast, complete | empty, then fills |
| moving between pages | full reload | instant |
| search engines, previews | sees everything | may see nothing |
| works without JS | yes | no |
| feels like an app | not really | yes |

Neither wins. A news site wants the left column; a design tool wants
the right. Most real sites now do **both** &mdash; server-render the first
screen, then hand over to the browser. That's largely what Next.js and
Nuxt are for.

### Ajax &mdash; why any of this exists

Before about 2005, every click meant a full page reload. Everything
you'd typed, your scroll position &mdash; rebuilt from nothing.

The demo has a comment box. **Type something first**, then press each
button:

- **the old way** &mdash; the screen is wiped and rebuilt, and what you
  typed is gone
- **the Ajax way** &mdash; only the new comment appears; your text is still
  there

```js
const res  = await fetch("/api/comments");  // ask for data, not a page
const data = await res.json();
list.append(buildRow(data));                // change only this piece
```

> **`fetch` and `await`.** `fetch` asks a server for something. It
> doesn't answer instantly &mdash; that's a round trip, Stage 6. `await`
> means *wait here for the answer before going on*, without freezing
> the page while it waits. (Remember the single lane from Stage 5?
> This is how you leave the lane free.) You don't have to write this
> yet; you just need to recognise it.

That shift &mdash; asking for *data* instead of a *page* &mdash; is what made
the web feel like software instead of a stack of documents. Everything
in Stage 11 exists because of it.

### For design

| If they say | Then |
|---|---|
| "it's server-rendered" | page transitions are expensive; design a clean reload |
| "it's a single-page app" | transitions are cheap &mdash; but ask what the first screen looks like while loading |
| "we fetch it after load" | there's a gap, and **you should be designing it** |

That last one is the one people forget. The empty state during loading
is a design decision &mdash; it's just usually made by accident.

---

# Stage 11 &middot; Why frameworks exist

**Folder:** [`10-frameworks/`](../10-frameworks/) &nbsp;&nbsp;[open it &rarr;](../10-frameworks/)

React, Vue, Svelte. You keep hearing the names. They all solve **one
problem**, and you've already met it in Stage 3.

### Do this

Use the first cart, then press **clear**. The item count doesn't reset.

That bug is deliberate, and it's the whole point: that cart updates the
list, the total and the header separately, and one got forgotten. This
is what always happens eventually &mdash; not because people are careless,
but because every new feature adds another place to remember.

The second cart rebuilds everything from the data with one `render()`.
It can't drift. You wrote this in Stage 3.

### What a framework adds

Way 2 is correct but rebuilds everything each time. Fine for a small
list; wasteful for a big one, and it destroys things like a half-typed
input.

A framework lets you **write Way 2** and get **Way 1's efficiency**: you
describe the screen from the data, it works out the smallest set of
real changes.

That's the entire pitch. Everything else is detail.

### The names you keep hearing

Scroll down in the demo for a timeline. The short version:

| Era | Name | What it fixed |
|---|---|---|
| 2006&ndash;2014 | **jQuery** | browsers disagreed about everything |
| 2011&ndash;today | **Bootstrap** | everyone rebuilding buttons and grids |
| 2013&ndash;today | **React**, Vue | screens drifting out of sync with data |
| 2016&ndash;today | **Svelte**, Solid | the frameworks themselves got heavy |
| 2019&ndash;today | **Tailwind** | every Bootstrap site looked like a Bootstrap site |

Laid out in time, the overlap is the point:

```mermaid
timeline
  title Each one answers the one before it
  2006 : jQuery arrives
       : browsers disagreed about everything
  2011 : Bootstrap
       : everyone was rebuilding the same buttons
  2013 : React, then Vue
       : screens kept drifting out of sync with data
  2016 : Svelte, Solid
       : the frameworks themselves had got heavy
  2019 : Tailwind
       : every Bootstrap site looked like a Bootstrap site
```

Each one solved the pain of the era before it. None of them was
invented to be fashionable, though they all became fashionable.

Notice that these are **not five competing options** on a menu. They
are five answers to five different problems, arriving in order &mdash; which
is why "which framework should I learn?" is the wrong question until
you know which pain you have.

### jQuery, and why it's gone

The demo defines a working `$` in about ten lines. Press both buttons &mdash;
plain JavaScript and `$(".box").hide()` do exactly the same thing.

That's worth seeing once, because `$` looks like magic and isn't. It's a
function that grabs elements and returns an object whose methods loop
over them.

The reason you don't need it now:

| jQuery | What you already write |
|---|---|
| `$(sel)` | `document.querySelectorAll(sel)` |
| `.on("click", f)` | `.addEventListener("click", f)` |
| `.addClass("x")` | `.classList.add("x")` |
| `$.ajax(...)` | `fetch(...)` |

The browser absorbed it. **You learned jQuery's replacement in Stage 1
without anyone calling it that.**

It still runs a huge share of the web, so you'll meet it in older code.
You just wouldn't start something new with it.

### Bootstrap, and what came after

Bootstrap handed everyone the same ready-made components. That was the
point &mdash; and eventually the complaint, because sites started looking
the same.

```html
<!-- Bootstrap: named components -->
<button class="btn btn-primary">Save</button>

<!-- Tailwind: small utilities, composed -->
<button class="px-4 py-2 rounded bg-blue-600 text-white">Save</button>

<!-- this project: plain CSS -->
<button class="primary">Save</button>
```

Neither is correct in general. Bootstrap is fastest when you want
something standard. Tailwind is fastest once you have your own design
language. Plain CSS is what you should learn on, because **both of the
others are shortcuts for it** &mdash; and shortcuts are much easier to judge
once you know what they're shortening.

### Do you need one?

| Situation | Honest answer |
|---|---|
| Landing page, form, portfolio | No. Plain files are faster to build and to load. |
| Dashboard with live data everywhere | Probably. |
| Hundreds of rows updating constantly | Yes. |
| A team that already uses one | Yes, and that's a fine reason. |

### For design

A framework makes some things cheap and others expensive. Reordering a
list with animation is harder than it looks. Keeping scroll position
across a view change is harder than it looks.

You don't need to know why. You need to know **that these are the
expensive ones**, so you can ask early rather than redesign late.

---

# Stage 12 &middot; Packaging

**Folder:** [`14-packaging/`](../14-packaging/) &nbsp;&nbsp;[open it &rarr;](../14-packaging/)

"The build", "bundling", "webpack", "Vite", "npm install". This is what
all of it means &mdash; and why this project deliberately has none of it.

### Start from what's here

This repo has **no build step**. You save a file, the browser reads
that exact file.

```mermaid
flowchart LR
  A["index.html<br/><i>what you write</i>"] --> B["index.html<br/><i>what the browser reads</i>"]
  style A fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

Most real projects don't work that way:

```mermaid
flowchart LR
  A["47 files<br/><i>what you write</i>"] --> B{{"the build"}}
  B --> C["2 files<br/><i>what ships</i>"]
  style B fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

### Why anyone does that

**One: fewer trips.** Every file on a page is its own request.
Press **load it both ways** &mdash; 40 small files cost 940ms, the same code
bundled into one costs 238ms. Same bytes; the difference is purely how
many times you had to ask.

**Two: smaller.** Press **minify this**. Comments, spacing and long
names are for humans; the browser doesn't need any of them. The demo
goes from 229 characters to 67 &mdash; 71% smaller, identical behaviour.
That's why `view-source` on a real site looks like soup.

**Three: new code on old browsers.** You write today's JavaScript, the
build rewrites it into the older dialect everything understands. That's
why a team can support an old browser without writing worse code.

### The names, briefly

| Name | What it is |
|---|---|
| **npm** | where packages come from. `npm install` downloads other people's code |
| **package.json** | the list of what this project uses |
| **node_modules** | where it all lands. Enormous. Never touched by hand |
| **webpack** / **Vite** | the builders. Vite is what new projects use |
| **Babel** | rewrites new JavaScript into old |
| **dist** / **build** | the output folder &mdash; this is what actually ships |

You won't have to configure any of these. But when someone says
*"it works locally but not in the build"*, you now know those are two
genuinely different things, and that's usually the whole bug.

### For design &mdash; the part that reaches you

| You ask for | No build (like here) | With a build |
|---|---|---|
| change a colour | save, reload. Seconds | rebuild, redeploy |
| see it live | immediately | after the pipeline runs |
| a tiny copy fix | trivial | same process as anything else |

This is why **"it's just a one-word change" can still take a day.** The
change *is* trivial. Getting it in front of users is the part that
isn't.

> Worth asking once on any project:
> **"How long from a change being made to it being live?"**
>
> The answer tells you how bold you can be with late edits &mdash; and
> whether "we'll fix the copy after launch" is realistic or a fantasy.

---

# Stage 13 &middot; Felt speed

**Folder:** [`11-perception/`](../11-perception/) &nbsp;&nbsp;[open it &rarr;](../11-perception/)

Four loading states. All of them take **exactly 2.5 seconds**.

### Do this

Run all four. Notice which ones you're willing to sit through.

Nothing at all is unbearable. A spinner is tolerable. Progress is fine.
A skeleton barely feels like waiting &mdash; the page looks like it's
assembling rather than stalling.

Same duration, every time.

### Rough thresholds

| Delay | Feels like | Do |
|---|---|---|
| under 100ms | instant | nothing |
| 100ms &ndash; 1s | noticeable, fine | small change on the button |
| 1s &ndash; 3s | waiting | spinner or skeleton |
| over 3s | is it broken? | progress, and something useful meanwhile |

### For design

This is the most directly useful thing in this document.

**You can't always make it faster. You can almost always make the wait
make sense.** And the second costs an engineer very little, which makes
it the kind of request that actually gets built.

"Can we add a skeleton here?" is a small ask. "Can you make the API
twice as fast?" usually isn't. Knowing which one solves your problem is
the job.

---

## What the nine demos gave you

Not "write a backend." Something more useful:

- Look at an interaction and guess what it costs
- Tell *slow* apart from *badly handled*
- Ask for the cheap fix instead of the expensive one
- Understand the answer when someone explains why something is hard

That's the vocabulary. It's what makes a designer easy to build for &mdash;
and being easy to build for is how your designs survive contact with
an engineering team.

---

# Stage 14 &middot; Now bring in AI

Once the demos above make sense.

This is what Session 1 promised: **fundamentals first, then AI.**
Here's why the order mattered.

By now you can:

- read code and tell whether it does what you meant
- describe an interaction precisely enough to be built
- test it the way a real person will use it
- fix it when it's wrong
- tell roughly what something costs to build

That list is exactly what turns AI from magic into a tool. Someone
without it gets whatever they're handed. You get to have an opinion.

---

## The part nobody tells you

Remember the focus bug in `05-modal/`?

```js
backdrop.hidden = false;   // this line has to come FIRST
cancelBtn.focus();         // or this one silently does nothing
```

An AI would very likely have written that in the wrong order. Not
because it's bad at this &mdash; because **the broken version looks
completely correct.** It runs. No error. The modal opens and fades
in beautifully. Every screenshot looks perfect.

The only way to catch it is to put the mouse down and press Tab.

That's the job now. Not writing every line yourself &mdash; **knowing
what to check.**

---

## How to ask

| Instead of | Ask for |
|---|---|
| "make me a modal" | "a modal that closes on Esc and on backdrop click, moves focus to the first button on open, and returns focus to the opener on close" |
| "make it look nicer" | "more breathing room between the rows, and a visible focus ring on the buttons" |
| "fix this" | "clicking remove deletes two items instead of one &mdash; here's the code" |

The second column is a **spec**. Writing one is the actual skill, and
it's the same skill whether the thing reading it is an AI or a developer
on your team.

This is reason 2 from day one, arriving on schedule: the person who can
write the second column gets good work back. The person who can only
write the first column gets whatever shows up.

---

## What to check, every time

Treat generated code like a pull request from a stranger who is
confident and fast and occasionally wrong.

- [ ] **Does it run?** Open the console. Red text?
- [ ] **Does it do what I actually asked?** Not something adjacent.
- [ ] **Keyboard only.** Tab, Enter, Space, Escape. No mouse.
- [ ] **Does it break the rest of the page?** Check what was already working.
- [ ] **Can I explain every line?** If not, ask what that line does &mdash; don't skip it.

That last one is the whole game. The moment you ship code you can't
explain, you've stopped being the person in charge of it.

---

## Three ways this goes wrong

**1. Accepting code you don't understand.**
It works today. In two weeks it breaks and you have no idea where to
start, because you never knew how it worked. Ask it to explain, or
ask for a simpler version.

**2. Asking too early.**
Fifteen minutes of being stuck teaches you more than a correct answer
delivered instantly. The struggle is not wasted time &mdash; it's the part
where it sticks.

**3. Letting it make the design decisions.**
AI will happily pick for you: one accordion section open or several,
error on typing or on submit, modal or inline. Those are *your* calls.
They depend on who's using it and what they're trying to do, and the
AI doesn't know either.

> It's very good at **how**. You stay in charge of **what** and **why**.

---

## The tool: Grok Build

Up to now you've used VS Code with no AI in it. That was on purpose.

Grok Build is the editor you switch to here. It's the same thing that
used to be called **Cursor** &mdash; SpaceX bought the company that made it
and renamed it on 30 November 2026.

> **Heads up, because this is genuinely confusing:** the rename isn't
> finished. The website still says "Cursor" in places, the download is
> still a file called Cursor, and the app may still install as
> `Cursor.app`. Same product. Don't go hunting for a separate download.

### Two different things share this name

| | What it is | Use |
|---|---|---|
| **Grok Build** (desktop app) | an editor, like VS Code | **this one** |
| **Grok Build** (terminal CLI) | the `grok` command in a terminal | not yet |

They're both real and both current. You want the **app**.

### Installing

1. Go to <https://cursor.com/downloads>
2. Download the macOS build (**Apple silicon** for any recent Mac;
   **Intel** only for older ones &mdash; check &#63743; menu &rarr; About This Mac)
3. Drag it into Applications, same as any other app
4. Open it, and sign in when it asks

It can import your VS Code settings on first launch. Say yes &mdash; your
Live Server setup and shortcuts carry over, so nothing you've learned
about the editor goes to waste.

### One thing to check yourself

The pricing tiers here aren't verified, and they change. Check the
site before signing up for anything &mdash; and don't enter a card
without talking to a parent first.

### The one setting that matters

Find the autocomplete / "AI suggestions as you type" setting and
**turn it off for now.**

Not forever. But when it finishes your lines for you, you stop
recalling how to write them, and you won't notice it happening. Ask
for help deliberately &mdash; by selecting code and asking &mdash; rather
than having it constantly volunteered.

Turn it back on in a month if you want it. By then you'll be able to
tell whether a suggestion is any good.

---

## A good way to work

1. **Decide what you want.** In words, before any code. Be specific.
2. **Build the first version yourself.** Even badly. Even partly.
3. **Ask for help with the stuck part**, not the whole thing.
4. **Read what comes back.** Change one thing and predict what happens.
5. **Test it with the keyboard.**
6. **Keep it only if you can explain it.**

Steps 1 and 6 are the ones that keep this from turning into copy-paste.

---

## The thing worth protecting

> **From Dad:** "I'm not giving up on you being smart just because
> AI exists."

That was the promise in Session 1, and the risk is real: using AI well feels
almost identical to using it badly. Both produce working code quickly.
The difference only shows up later &mdash; when something breaks, or when
someone asks you *why*.

The habit that protects you is small and boring: **you stay the one who
decides, and you stay the one who understands.** The code can come from
anywhere.

---

---

# Throughout

## Weekly rhythm

| | |
|---|---|
| **Every session** | one thing you can see working |
| **Every week** | add it to `index.html` so it joins the list |
| **Whenever you feel like it** | open it on your phone |

That last one does more for motivation than anything else on this page.

---

## Three rules

**1. Working ugly beats broken pretty.**
Get it working. Then make it nice.

**2. Fifteen minutes stuck, then ask.**
Under fifteen, you're robbing yourself. Over thirty, you're just frustrated.

**3. Build what annoys you.**
Pick things from your own homework list — the stuff you screenshotted.
Nothing beats building something you actually wanted to exist.

---

# Where to go next

Everything here is **free and verified working** as of December 2026.
You do not need to pay for any of this.

Everything below was opened and checked. Where a price is involved,
the course page said **"Current price: Free"** at the time of writing
&mdash; but Udemy prices do change, so glance at the price before you
enrol. If one has gone paid, the non-Udemy options never will.

## If you want one place to start

**[freeCodeCamp &mdash; Responsive Web Design](https://www.freecodecamp.org/learn/2022/responsive-web-design/)**

Free forever, no account tricks, and it ends with a certificate.
Roughly 6&ndash;8 hours, entirely in the browser, and the projects are real
ones. If you only take one thing from this page, this is it.

## Interactive, if reading bores you

| | |
|---|---|
| **[Scrimba &mdash; HTML and CSS](https://scrimba.com/learn-html-and-css-c0p)** | you type into the video as it plays. Built with Mozilla. ~6 hours |
| **[Scrimba &mdash; JavaScript](https://scrimba.com/learn-javascript-c0v)** | the same format, ~9 hours |
| **[Flexbox Froggy](https://flexboxfroggy.com/)** | a game. Twenty minutes and layout stops being scary |
| **[Grid Garden](https://cssgridgarden.com/)** | the same idea for CSS Grid |

Those last two are worth doing **this week**. They are short, they are
genuinely fun, and layout is the thing designers hit first.

## When you want the real thing

| | |
|---|---|
| **[The Odin Project](https://www.theodinproject.com/paths/foundations/courses/foundations)** | project-based and demanding. No hand-holding, no certificate. Good *after* the basics |
| **[MDN &mdash; Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development)** | written by the people who document the browser. Dry, correct, never out of date |
| **[javascript.info](https://javascript.info/)** | the best free JavaScript book there is. Keep it for Part 2 topics |

## Closest to UX

| | |
|---|---|
| **[web.dev &mdash; Learn CSS](https://web.dev/learn/css)** | Google's course. Modern, thorough, free |
| **[web.dev &mdash; Learn Design](https://web.dev/learn/design)** | responsive design from the browser's side &mdash; unusually close to a designer's job |
| **[MDN &mdash; Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)** | why Stage 4 insisted on real buttons and focus |

## Quick lookup

**[W3Schools](https://www.w3schools.com/js/default.asp)** &mdash; not a
course, but the fastest answer to "what does this one thing do," with
an editor you can type into. Fine for looking things up; thin as a way
to learn.

**[CSS-Tricks guides](https://css-tricks.com/guides/)** &mdash; the Flexbox
and Grid guides are what working developers actually keep open.

---

## Udemy, free ones

Udemy's catalogue is mostly paid, but it has a free tier. These five
were **verified free**, and they are short enough to finish:

| | |
|---|---|
| **[Build Your First Website in 1 Week](https://www.udemy.com/course/build-your-first-website-in-1-week/)** | HTML and CSS, 3 hours, 28 downloads. The most complete free one |
| **[Web Development By Doing: HTML / CSS](https://www.udemy.com/course/web-development-learn-by-doing-html5-css3-from-scratch-introductory/)** | 1 hour, from scratch. Good as a first taste |
| **[JavaScript Essentials](https://www.udemy.com/course/javascript-essentials/)** | 6.5 hours, ends with a mini project |
| **[JavaScript for Beginners](https://www.udemy.com/course/free-javascript-course/)** | 2 hours, practical |
| **[Chrome DevTools: The Basics](https://www.udemy.com/course/devtools-2017-the-basics-of-chrome-developer-tools/)** | 44 minutes. Picks up exactly where Session 1 left off |

That last one is worth doing early. DevTools is where you already had
your first real moment, and 44 minutes turns that into a habit.

One warning: a lot of Udemy courses that *look* free in search results
are not &mdash; two from the same search turned out to be $13.99. Always
check the price box on the page itself.

## Places to test an idea

Not courses. Somewhere to try one thing without setting up a project:

| | |
|---|---|
| **[CodePen](https://codepen.io/pen/)** | HTML, CSS and JS side by side, result updates as you type. What most designers use |
| **[JSFiddle](https://jsfiddle.net/)** | plainer. Good for pasting a bug into when asking for help |
| **[MDN Playground](https://developer.mozilla.org/en-US/play)** | by the people who document the browser. No account, ever |
| **[CodeSandbox](https://codesandbox.io/)** | a whole project rather than a snippet. For when you try React |
| **[StackBlitz](https://stackblitz.com/)** | same idea, opens faster |

## Somewhere to think before you build

Those are for code. This one isn't &mdash; and for a designer it may
matter more:

| | |
|---|---|
| **[Excalidraw](https://excalidraw.com/)** | a whiteboard that draws in a deliberately rough, hand-drawn style. Free, no account, works in the browser |

Before you write a line of code, draw the screen. Boxes and arrows.
What's at the top, what happens when this is tapped, where it goes
next. Five minutes of that saves an hour of building the wrong thing.

The rough style is the point. A neat mockup makes people argue about
the colour of a button. A sketch that looks like it was drawn on a
napkin makes them argue about whether the button should be there at
all &mdash; which is the conversation you actually want this early.

It's also what you'd show in an interview or a portfolio: not just the
finished screen, but the thinking that got you there. **Draw it, then
build it** is a habit worth starting now.

> Save with **File &rarr; Save to...** &mdash; it writes a `.excalidraw`
> file you can keep in a folder here next to the page it describes.

**[CodePen's trending page](https://codepen.io/trending)** is worth
browsing on its own. Every piece is someone's work with the code right
there &mdash; find something you like, open the CSS panel, see how they did
it. That's a good evening, and it's how a lot of people learn CSS.

The split in practice: **a pen for a quick test, this repo for anything
you want to keep.** A pen is easy to share and easy to lose; work here
goes to GitHub and gets a real address.

## What I'd actually suggest

Not all of it. In this order:

1. **Flexbox Froggy and Grid Garden** &mdash; this week, for fun
2. **freeCodeCamp Responsive Web Design** &mdash; over a few weeks, for the
   certificate and the structure
3. **Scrimba JavaScript** &mdash; once the pages in this repo feel easy
4. **MDN and javascript.info** &mdash; as reference, forever

And keep building things here in between &mdash; in this repo for anything
real, in a CodePen when you just want to try something.

A course teaches you what exists. **Only building teaches you what you
can do with it.**

---

**Back to** [Session 1](01-why.md) &middot; [Setup](02-setup.md) &middot; [Practice 1](03-practice.md)

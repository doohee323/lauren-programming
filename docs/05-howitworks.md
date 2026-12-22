# Practice 2 &middot; How It Actually Works

> You've built things. Now find out what was going on underneath.
>
> **Six demos, each one a thing you can see happen.** Everything here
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

**Folder:** `06-eventloop/`

A browser tab runs your JavaScript on **one thread**. That same thread
also paints the screen and handles your clicks.

So there is no such thing as JavaScript running "in the background" of
a page. If your code is running, nothing else is.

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

**Folder:** `07-network/`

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

```
wait for the server     ->  always truthful, often feels broken
assume it worked        ->  feels instant, occasionally has to take it back
```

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

**Folder:** `08-rendering/`

Between your CSS and the pixels, there's a pipeline:

```
Style  ->  Layout  ->  Paint  ->  Composite
```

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

**Folder:** `09-state/`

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

### For design

This looks technical. It isn't.

Ever filtered a shop, clicked a product, pressed back, and lost your
filters? Someone kept that state in a variable instead of the URL.

Ever sent someone a link to "the thing you're looking at" and they got
a blank search page? Same cause.

**"Should this be in the URL?"** is a design question. It decides
whether your work can be bookmarked, shared, or recovered with the
back button &mdash; and it's much cheaper to ask before it's built.

---

# Stage 9 &middot; Why frameworks exist

**Folder:** `10-frameworks/`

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

# Stage 10 &middot; Felt speed

**Folder:** `11-perception/`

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

## What the six demos gave you

Not "write a backend." Something more useful:

- Look at an interaction and guess what it costs
- Tell *slow* apart from *badly handled*
- Ask for the cheap fix instead of the expensive one
- Understand the answer when someone explains why something is hard

That's the vocabulary. It's what makes a designer easy to build for &mdash;
and being easy to build for is how your designs survive contact with
an engineering team.

---

# Stage 11 &middot; Now bring in AI

Once the demos above make sense.

This is the thing that was promised on day one: **fundamentals first,
then AI.** Here's why the order mattered.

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

### What I can't tell you

I haven't verified the pricing tiers or whether there's a free plan.
Check that on the site before signing up for anything, and don't put
a card in without Dad.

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

> "I'm not giving up on you being smart just because AI exists."

That was the deal on day one, and the risk is real: using AI well feels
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

**Back to** [Session 1](01-why.md) &middot; [Setup](02-setup.md) &middot; [Practice 1](03-practice.md)

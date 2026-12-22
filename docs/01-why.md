# Session 1 &middot; Why Learn to Code in the Age of AI

> **Who this is for:** no programming background, heading toward UX
> **No syntax is taught in this session. Not one line.**

---

## Watch this first &mdash; together, before anything else

```youtube
_qYUwrJ_XHo
```

**스탠퍼드 교수가 6년간 실험하고 내린 결론: AI시대에도 배워야합니다**
&nbsp;&middot;&nbsp; EO Korea &nbsp;&middot;&nbsp; 17 minutes &nbsp;&middot;&nbsp; Korean
&nbsp;&middot;&nbsp; [open on YouTube &rarr;](https://www.youtube.com/watch?v=_qYUwrJ_XHo)

Chris Piech teaches computer science at Stanford and runs **Code in
Place**, their free coding course. He has spent six years watching what
happens to beginners as AI got good &mdash; and his answer to "why bother
now?" comes from that, not from opinion.

Seventeen minutes of someone with real standing saying it lands
differently than Dad saying it. Watch it **with her**, then ask the
first question below before giving any of your own answers.

> **Why before, not after:** this session asks her to come up with her
> own reason. If you lecture first and play the video second, the video
> becomes a quiz on what you said. The other way round, she gets to
> disagree with a Stanford professor over dinner &mdash; which is a much
> better evening.

---

## What this session is for

Two things only.

1. She comes up with **her own answer** to "why bother, when AI does it?"
2. She gets a **map of how the web works** in her head

There is a third goal: **ending on "that was fun."**
It matters more than covering the material.

---

## Before you start

### Name the old failure first

> "Remember when I tried to teach you to code when you were little?
> I did it wrong. I started with syntax.
> No wonder it was boring. We're doing it differently this time."

Getting her guard down is the first job.
Don't tiptoe around it — bring it up yourself, with a laugh.

### Watch your talk ratio

If you do all the talking, it fails.
Drop in **"what do you think?"** after each point.

---

# Part 1 &middot; Why still learn to code

## Start honest

Don't lie to her. "There are things AI can't do" is false,
she already knows it, and once she catches it the rest stops landing.

> "AI writes good code. It's going to get better. I use it every day.
> So I'm not going to tell you that you'll be better at it than AI.
> But there's still a reason to learn this."

Starting here tells her this isn't a sales pitch, and she'll actually listen.

---

## Reason 1 &middot; To judge it, you have to be able to read it

AI hands you code. But **who decides whether it's any good?**

> "Translation apps got really good. But people who know the language
> still get way more out of them — because they notice when the
> translation is off. If you don't know the language, whatever it
> hands you is what you get."

Then the UX version:

> "Say AI gives you ten design options.
> If you can't tell which one is good, it doesn't matter
> whether it gave you ten or a hundred."

**Ask:** "Have you ever used AI and thought, that's not right?"

---

## Reason 2 &middot; To get something good, you have to know how to ask

Same AI. Different results.

| | The prompt | What comes back |
|---|---|---|
| A | "Make me a login screen" | Something generic |
| B | "Don't show the password error while they're typing — wait until they submit. And say which field is wrong in words, not just color." | Something good |

> "The goal is to become someone who can write B.
> And only someone who speaks both UX and engineering can write B."

---

## Reason 3 &middot; I'm not giving up on you being smart

This is the center of the session. Say it in your own words.

> "I want you to be smart.
> I'm not giving that up just because AI exists.
>
> Thinking for yourself costs more energy. Handing it to AI is easier.
> But if you always pick easy, eventually you won't even know
> **what's worth handing over.**
>
> Coding teaches you how to think.
> Break a big thing into small things, put them in order,
> and when it doesn't work, figure out why.
> That's a skill you use forever, with or without code."

---

## Reason 4 &middot; The advantage of starting now

**Save this for last.** It should be the line she walks away with.

> "If you start now, you'll build things I can't even picture.
>
> My generation thinks in terms of what already exists.
> You don't have that frame yet. That's the real advantage."

---

## The deal &middot; about the order

> "So here's the order.
> **Build the fundamentals first. Then I'll teach you to code with AI properly.**
>
> Flip the order and it works much worse.
> Use AI without the fundamentals and you just take whatever it gives you.
>
> And the fundamentals aren't long. Shorter than you think."

### Define the finish line

A vague "fundamentals" drains motivation. She needs to see the end.

> "**When you can build an accordion and a modal with your own hands,
> we start using AI together.** That's the exam.
> Then we install Grok Build and I'll show you how to use it properly."

```mermaid
flowchart LR
  F["<b>The fundamentals</b><br/><i>button · dark mode · list</i><br/>shorter than you think"]
  X{"🎯 <b>The exam</b><br/>an accordion and a modal,<br/><i>with your own hands</i>"}
  A["<b>Then AI, properly</b><br/><i>install Grok Build</i><br/>you can tell when it's wrong"]
  F --> X --> A
  style X fill:#fdeceb,stroke:#e0594b,stroke-width:2px
  style A fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

That one sentence is what carries the next several weeks. Show her this
picture when she asks how much longer the boring part lasts &mdash; the
answer is a thing she can point at, not a date.

---

# Part 2 &middot; The big picture: how the web works

Give her a **map**, not syntax.
With the map first, everything she learns later lands as
"ah, that's where this goes."

> Part 1 was talking. Part 2 has to be **hands**.
> Give her the keyboard.

---

## (1) Three jobs

**Folder:** [`00-roles/`](../00-roles/) &nbsp;&nbsp;[open it &rarr;](../00-roles/)

Don't explain this. **Let her switch them off.**

The page has one product card and two buttons: *CSS: on* and
*JavaScript: on*. Hand her the laptop and let her press them.

| | Like | What it does |
|---|---|---|
| **HTML** | the skeleton | what exists (heading, button, image) |
| **CSS** | clothes and makeup | how it looks (color, size, position) |
| **JavaScript** | muscles and nerves | what happens when you do something |

### What she should notice

- **CSS off** &mdash; it turns ugly, but the name, the price and the
  button are all **still there**. Still readable. Still works.
- **JavaScript off** &mdash; it looks perfect and the heart does
  **nothing**.

> "Only one of them is allowed to go missing.
> No CSS is ugly. No JavaScript is dead.
> **No HTML is nothing at all** &mdash; there's nothing for the other two
> to work on."

### The part worth pausing on

Show her that all three say the word `heart`:

```
<button class="heart">          <- HTML: it exists
.heart { font-size: 26px; }     <- CSS: what it looks like
heart.addEventListener(...)     <- JS: what it does
```

> "That name is how the three talk to each other."

### Then: CSS on its own

**Folder:** [`00-css/`](../00-css/) &nbsp;&nbsp;[open it &rarr;](../00-css/)

CSS is the one she'll touch most, so it gets its own page &mdash; with
sliders rather than explanations.

Five things, in order of how often they bite:

1. **The box model.** Set a width of 200px, then add padding. Watch the
   box become 280px. Then press `border-box` and watch it behave. This
   single setting is why beginner layouts don't line up.
2. **Flexbox.** `justify-content` and `align-items` as buttons, so the
   words attach to a picture instead of a definition.
3. **Colour in `hsl`.** Three sliders that mean hue, saturation,
   lightness &mdash; so a hover colour is one number away, not a guess.
4. **Type.** The readout counts characters per line and tells her when
   it's getting hard to read. Line length matters more than font size.
5. **Which rule wins.** Tag, then class, then id &mdash; the thing that
   explains why her colour "didn't work".

> "You don't have to remember these. You have to recognise them when
> DevTools shows you one."

That one idea makes Stage 1 make sense before she gets there.

---

## (2) Open DevTools &mdash; the high point of this session

**She does this herself.** Do not demo it.

### Steps

1. Open a site she likes in Chrome
2. `F12`, or `Cmd + Option + I`
3. **Elements** tab &rarr; double-click a headline &rarr; **type her own name**
4. In the **Styles** panel, change one color value

### Why this matters

When the headline turns into her name, her face changes.

> **"The web isn't a finished product. You can pry it open."**

She learns that in her body. You can't get there by explaining it.

### Say this right after

> "That only changed on your screen. Reload and it's back.
> Nothing happened to their servers.
> But **on a site you build, you can change it for real.**"

### Then go deeper, on our own page

**Folder:** [`00-devtools/`](../00-devtools/) &nbsp;&nbsp;[open it &rarr;](../00-devtools/)

The moment above is the hook. This page is the actual skill, and it's
built to be taken apart &mdash; parts of it are broken on purpose.

| Panel | The question it answers |
|---|---|
| **Elements** | what is this thing made of? |
| **Styles** | why is it that colour / size? |
| **Console** | why is nothing happening? |
| **Device mode** | how does it look on a phone? |
| **Network** | why is it slow? |

Three things on that page are worth doing with her sitting there:

1. **The strikethrough.** One line has two colour rules fighting. In
   Styles, the losing one has a line through it. This is the answer to
   "I set the colour and nothing happened" about 90% of the time.
2. **The broken button.** It throws a real error. The Console names the
   file *and* the line, and clicking the line number jumps to the code.
   She won't fix it &mdash; but "the console says `addEventListener of
   null`" is a far better bug report than "it doesn't work."
3. **Slow 4G.** Network tab, throttling dropdown. A design that's fine
   on a laptop can be unusable on a phone on a train, and this is the
   two-click way to find that out before it ships.

> "You don't have to master any of this.
> **Knowing which tab to open** already puts you ahead of most people
> in the room."

---

## (3) My computer vs. that computer

```mermaid
flowchart LR
  A["📱 phone / laptop<br/><b>front end</b><br/><i>shows the screen</i>"]
  B(("internet"))
  C["🖥 server<br/><b>back end</b><br/><i>keeps the data</i>"]
  A <--> B <--> C
  style A fill:#fdeceb,stroke:#e0594b,stroke-width:2px
```

**You work on the left.**

> "Your comment doesn't get saved on your phone.
> It flies over to that other computer and gets stored there.
> That's why it's still there when you get a new phone."

Make it clear that **UX lives on the left side.**

### Which side is this?

Same page, the **who does what?** button. The test that sticks:

> **"If it still works with the wifi off, it's front end."**

| Front end | Back end |
|---|---|
| the heart turns red | remembering that *you* liked it |
| the menu slides open | which items you're allowed to see |
| "password too short" appears instantly | checking the password is actually right |
| the spinner spins | the thing you're waiting for |

That last row is the one to say out loud. **The spinner is front end.
What it's waiting for is not.** A designer who knows that asks a very
different question in a review.

---

## (3b) What happens when she types an address

Still on the same page: six steps, one at a time.

```mermaid
sequenceDiagram
  participant D as Her device
  participant N as DNS
  participant S as Server
  D->>N: 1. where is shop.com?
  N-->>D: it's at 93.184.x.x
  D->>S: 2. send me the page
  S-->>D: 3. here's the HTML
  D->>S: 4. and these files too
  S-->>D: CSS, JS, images
  Note over D: 5. now draw it
  Note over D: 6. make it respond
```

Steps 1&ndash;4 are **waiting**. Steps 5&ndash;6 are **working**.

Walk through it with her pressing the button. The point isn't the
mechanism &mdash; it's the split:

> "Steps 1 to 4 are **waiting**. Steps 5 and 6 are **working**.
> You can't do much about the waiting.
> **How it feels while waiting is entirely your job.**"

### Then connect it to things she's felt

| What she's seen | Which step |
|---|---|
| blank white screen at the start | still at 1&ndash;3, nothing has arrived |
| text appears, then jumps as images load | step 4 finishing at different times |
| looks ready but nothing is clickable | step 5 done, step 6 not yet |
| a spinner that never ends | step 6 asked and got no answer |

The third row is the one worth dwelling on:

> **"Looking ready and being ready are different moments."**
>
> "That gap is where people tap twice and get annoyed.
> Nobody designed that gap. It just happened.
> **Noticing it is the job.**"

This is also a quiet preview of Stage 6, where she'll build the
optimistic heart herself.

---

## (4) So where does UX fit?

Put UX on top of the map. **This one example is enough.**

> "You tap the heart, and the server takes a second to answer.
> During that second, nothing happens on screen. What do you do?
>
> **You think it didn't work, and you tap it again.**
>
> So real apps **fill the heart immediately.**
> They wait on the server in the background,
> and only undo it if the request actually failed.
>
> Designing that is UX.
> Knowing whether it's possible is engineering.
> **You need both to make a proposal anyone can act on.**"

```mermaid
sequenceDiagram
  participant H as 🧑 Her
  participant S as 🖥 The screen
  participant V as ☁ The server
  Note over H,V: The naive way
  H->>S: taps the heart
  S->>V: asks the server
  Note over S: nothing happens here<br/>for one whole second
  H->>S: taps again — "is it broken?"
  V-->>S: finally answers
  Note over S: now it's unhearted again
```

```mermaid
sequenceDiagram
  participant H as 🧑 Her
  participant S as 🖥 The screen
  participant V as ☁ The server
  Note over H,V: What real apps do
  H->>S: taps the heart
  S->>S: fills it instantly ❤
  S->>V: asks in the background
  V-->>S: confirms
  Note over S: nothing to do —<br/>it already looks right
  Note over S,V: only if it FAILED does<br/>the screen undo itself
```

Same second of waiting in both. Only one of them feels broken.

**Ask:** "Ever tapped something, got nothing back, and gotten annoyed?"

---

# Part 3 &middot; Wrapping up

## Preview the next session

> "Next time we set up your machine.
> After that, you change something and the screen changes right away."

## Homework &mdash; not coding

> "Over the next week, find **three moments** where you thought
> 'huh, why does it do that?'
>
> Could be something that impressed you, could be something annoying.
> Screenshot them."

### What the homework is really for

So the next session **starts with what she brought.**

Pick one of hers and say
**"want to build this?"**

She's building something she chose. That changes everything.

---

## Checklist

The session worked if these are true at the end.

- [ ] She pressed F12 with her own hands
- [ ] She changed a real site's text to her own name
- [ ] She can explain HTML / CSS / JS in her own words
- [ ] She accepts the order: fundamentals, then AI
- [ ] She knows the finish line (accordion + modal)
- [ ] **She had fun**

If the last one didn't happen, the rest doesn't count.

---

## Running notes

**Stop while she still wants more.**
The only goal on day one is "I want to do that again."

**Not finishing is fine.**
If Part 1 ran long because she was arguing with you, that's a better session, not a worse one.

**Don't try to win.**
If she pushes back, that's the good outcome. Think it through together.

---

**Next &rarr;** [Session 2 &middot; Setting up](02-setup.md)

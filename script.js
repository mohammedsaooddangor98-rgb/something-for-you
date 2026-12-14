/* A LITTLE SOMETHING FOR YOU — South African time (Africa/Johannesburg). */

const surprises = [
  {
    day: 21,
    dateLabel: "21 DECEMBER",
    title: "A little hello",
    icon: "✉",
    message: `Hey, my love. ❤️

So, this is your first little surprise. I thought I'd leave you something to open each day while I'm away, just so you have a little reminder of me😂

I know I won't be around to call you as often as I'd like, but that doesn't mean you're any less on my mind. I'll probably find myself wanting to tell you about the most random things, or wishing I could hear your voice like I usually do.

I hope whenever you open one of these little surprises, it puts a smile on your face, even if it's just a small one.

I really do enjoy having you in my life, and I'm glad we found our way to talking like this. You have a way of making even an ordinary day feel a little more special.

Anyway, I won't make this first one too long. There are still a few more surprises waiting for you.

Just remember that someone's thinking about you. ❤️`
  },
  {
    day: 22,
    dateLabel: "22 DECEMBER",
    title: "Why you're my favourite person",
    icon: "♡",
    message: `I was thinking about what to write for this one, and I realised there's actually quite a lot I could say.

You make me smile so easily, sometimes without even realising you're doing it. It could be something silly you say, a random conversation we have, or just seeing your name pop up on my phone. Somehow, you always manage to put a smile on my face.

I find myself looking forward to hearing from you, whether it's a message, a call, or just hearing about how your day went. Even when I don't have anything particularly interesting to say, I still want to talk to you.

And that's one of my favourite things about us. We can talk about absolutely nothing, go from one random topic to another, tease each other, laugh at the most ridiculous things, and somehow I never get tired of it.

I love all your little quirks, your personality, the way you tease me, and all those little things that make you you. Even the things you probably don't think twice about are things I find myself appreciating.

You've become someone I genuinely look forward to having in my day. Someone I want to tell things to, share little moments with, and get to know more and more.

I don't think you realise just how much happiness you bring into my days, but I hope this gives you a little idea.

So, if you ever wonder why you're my favourite person, well... this is a pretty good start. ❤️`
  },
  {
    day: 23,
    dateLabel: "23 DECEMBER",
    title: "A little note for you",
    icon: "💌",
    message: `Hey, my love. ❤️

I thought I'd leave you another little note today because, well, I miss you. ❤️

It's funny how quickly someone can become part of your everyday routine. I'm so used to talking to you, hearing your voice and sharing all the random little things with you that not having that for a few days feels a little strange.

I miss our little calls, our conversations, the laughter and all the silly things we end up talking about. It's become something I genuinely look forward to, and I don't think you realise just how much those little moments mean to me.

I hope you know how much I appreciate having you in my life. Getting to know you, learning all the little things about you and being able to share parts of my day with you has made me really happy.

I hope you're having a lovely day, my love. Take care of yourself and don't forget how special you are to me.

You're appreciated more than you know, and you're very much on my mind. ❤️`
  },
  {
    day: 24,
    dateLabel: "24 DECEMBER",
    title: "A Few Things I Like About You",
    icon: "🌷",
    message: `Hey, my love. ❤️

I thought I'd use today's little surprise to tell you a few things I really like about you.

I love how easy it is to talk to you, how we can go from one random topic to another, tease each other and somehow always find something to laugh about.

I enjoy hearing about your day, listening to your stories and getting to know all the little things that make you who you are.

And that nights we were on a call and you took your medication? 😂❤️ That was honestly the cutest you've ever been. I know you find it weird or awkward, but I found you very adorable. I still stand by that. 😂

I also love how you can make me smile without even trying. Sometimes it's something you say, sometimes it's just hearing your voice, and sometimes it's simply seeing a message from you pop up.

I'm really enjoying getting to know you, and I hope you know that I appreciate having you in my life.

There's still so much I'd like to learn about you, and I'm looking forward to every little bit of it.

❤️`
  },
  {
    day: 25,
    dateLabel: "25 DECEMBER",
    title: "One last little surprise",
    icon: "✧",
    message: `Hey, my love. ❤️

And just like that, we've reached the last little surprise.

I wanted to leave you with one more message before this little series comes to an end.

I hope these past few days have made you smile, because that was honestly the whole idea behind them. I wanted to do something a little different, something you could open each day and hopefully look forward to.

I know I say it quite often, but I really do like you. I like talking to you, hearing your voice, making you laugh and getting to know you more with every conversation.


Thank you for being you, for making my days a little brighter and for giving me so many reasons to smile.

I hope you enjoyed these little surprises as much as I enjoyed putting them together for you.

One last thing: you're very special to me, my love. Never forget that. ❤️`,
    finalReveal: true
  }
];

const TIME_ZONE = "Africa/Johannesburg";
const TESTING_MODE = false;
const grid = document.getElementById("dayGrid");
const progressText = document.getElementById("progressText");
const countdownLabel = document.getElementById("countdownLabel");

function southAfricanDateParts() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const get = type => parts.find(part => part.type === type).value;

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day"))
  };
}

function dateKey(year, month, day) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function unlockKey(day) {
  return dateKey(2026, 12, day);
}

function todayKey() {
  const d = southAfricanDateParts();
  return dateKey(d.year, d.month, d.day);
}

function isUnlocked(item) {
  return TESTING_MODE || todayKey() >= unlockKey(item.day);
}

function createCard(item, index) {
  const unlocked = isUnlocked(item);

  const card = document.createElement("article");
  card.className = `day-card ${unlocked ? "unlocked" : "locked"} tilt-${index % 2 ? "right" : "left"} day-${item.day}`;
  card.setAttribute("aria-expanded", "false");

  const dayNumber = document.createElement("span");
  dayNumber.className = "day-number";
  dayNumber.textContent = `DAY ${index + 1} · DEC ${item.day}`;

  const icon = document.createElement("span");
  icon.className = "day-icon";
  icon.textContent = item.icon;

  const title = document.createElement("span");
  title.className = "day-title";
  title.textContent = item.title;

  const status = document.createElement("span");
  status.className = "day-status";
  status.textContent = unlocked
    ? "✧ Hover or tap to open your letter"
    : `🔒 Opens on ${item.day} December`;

  card.append(dayNumber, icon, title, status);

  if (!unlocked) {
    card.setAttribute("aria-label", `${item.title}, locked until ${item.day} December`);
    return card;
  }

  const reveal = document.createElement("div");
  reveal.className = "letter-reveal";

  const rule = document.createElement("span");
  rule.className = "letter-rule";

  const message = document.createElement("span");
  message.className = "letter-message";
  message.textContent = item.message;

  const signoff = document.createElement("span");
  signoff.className = "letter-signoff";
  signoff.textContent = "With love, always ♡";

  reveal.append(rule, message, signoff);

  // THE FINAL REVEAL IS ONLY CREATED INSIDE DAY 25.
  if (item.day === 25 && item.finalReveal === true) {
    const finalButton = document.createElement("button");
    finalButton.type = "button";
    finalButton.className = "final-reveal-button";
    finalButton.textContent = "There's one last thing, my love... ♡";
    finalButton.setAttribute("aria-expanded", "false");

    const finalPanel = document.createElement("section");
    finalPanel.className = "final-reveal-panel";
    finalPanel.hidden = true;

    finalPanel.innerHTML = `
      <div class="final-headline">
        <h2>I MISS YOU</h2>
        <h2>SOOOOO MUCH</h2>
        <h2>I LOVE YOU ❤️</h2>
      </div>

      <div class="final-divider"></div>

      <div class="final-message">
        <p>There's something I really want you to know...</p>

        <p>
          I never expected to fall in love with someone
          without having met them or spent time together
          in person. But somehow, with you, it happened
          so naturally.
        </p>

        <p>
          Somewhere between our conversations, our calls,
          your laughter and all the little things about you,
          my feelings just grew.
        </p>

        <p>
          I didn't plan it. I wasn't looking for it.
          It just happened. And before I knew it,
          I had fallen in love with you.
        </p>

        <p>
          I can't explain exactly how or when it happened.
          I just know that what I feel for you is real,
          and I'm so grateful you came into my life.
        </p>

        <p>
          I cannot wait for all the memories we still
          have to make together. ❤️
        </p>
      </div>

      <p class="final-signoff">
        Until I get to see you again, my love. ❤️
      </p>
    `;

    finalButton.addEventListener("click", event => {
      event.stopPropagation();

      const opening = finalPanel.hidden;
      finalPanel.hidden = !opening;

      finalButton.setAttribute("aria-expanded", String(opening));

      finalButton.textContent = opening
        ? "Close this little note ♡"
        : "There's one last thing, my love... ♡";

      if (opening) {
        finalPanel.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      }
    });

    reveal.append(finalButton, finalPanel);
  }

  card.append(reveal);

  const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (supportsHover) {
    card.addEventListener("mouseenter", () => setCardOpen(card, true));
    card.addEventListener("mouseleave", () => setCardOpen(card, false));
  }

  card.addEventListener("click", event => {
    if (event.target.closest("button")) return;

    if (!supportsHover) {
      setCardOpen(card, !card.classList.contains("is-open"));
    }
  });

  card.addEventListener("focusin", () => setCardOpen(card, true));

  card.addEventListener("focusout", event => {
    if (!card.contains(event.relatedTarget)) {
      setCardOpen(card, false);
    }
  });

  card.tabIndex = 0;
  card.setAttribute("role", "group");

  return card;
}

function setCardOpen(card, open) {
  card.classList.toggle("is-open", open);
  card.setAttribute("aria-expanded", String(open));
}

function renderDays() {
  grid.replaceChildren();

  let unlockedCount = 0;

  surprises.forEach((item, index) => {
    if (isUnlocked(item)) unlockedCount++;
    grid.append(createCard(item, index));
  });

  progressText.textContent = `${unlockedCount} of 5 unlocked`;
}

function setCountdown(d, h, m, s) {
  document.getElementById("days").textContent = String(d).padStart(2, "0");
  document.getElementById("hours").textContent = String(h).padStart(2, "0");
  document.getElementById("minutes").textContent = String(m).padStart(2, "0");
  document.getElementById("seconds").textContent = String(s).padStart(2, "0");
}

function updateCountdown() {
  const today = southAfricanDateParts();
  const key = dateKey(today.year, today.month, today.day);
  const first = unlockKey(21);
  const last = unlockKey(25);
  const now = new Date();

  let target;

  if (key < first) {
    countdownLabel.textContent = "The first surprise unlocks in";
    target = new Date("2026-12-20T22:00:00.000Z");
  } else if (key <= last && today.day < 25) {
    countdownLabel.textContent = "Your next little surprise unlocks in";
    target = new Date(
      `2026-12-${String(today.day + 1).padStart(2, "0")}T00:00:00+02:00`
    );
  } else {
    countdownLabel.textContent = "All five little surprises are unlocked ♡";
    setCountdown(0, 0, 0, 0);
    return;
  }

  const diff = Math.max(0, target.getTime() - now.getTime());

  setCountdown(
    Math.floor(diff / 86400000),
    Math.floor((diff % 86400000) / 3600000),
    Math.floor((diff % 3600000) / 60000),
    Math.floor((diff % 60000) / 1000)
  );
}

renderDays();
updateCountdown();

let lastRenderedDate = todayKey();

setInterval(() => {
  updateCountdown();

  const currentDate = todayKey();

  if (currentDate !== lastRenderedDate) {
    lastRenderedDate = currentDate;
    renderDays();
  }
}, 1000);
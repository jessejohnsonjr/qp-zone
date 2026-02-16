/* ----------------------------
   The QP Zone — Site Scripts
-----------------------------*/

// Demo content (edit or replace with your own)
const games = [
  {
    title: "Skybound Drift",
    blurb: "Relaxing exploration with light puzzles and gorgeous vistas.",
    link: "https://example.com/skybound",
    image: "assets/images/placeholder.png"
  },
  {
    title: "Neon Grid Tactics",
    blurb: "Turn‑based strategy with a synthwave vibe.",
    link: "https://example.com/neon-grid",
    image: "assets/images/placeholder.png"
  },
  {
    title: "Pocket Chef",
    blurb: "Cozy cooking game—collect recipes and master timing!",
    link: "https://example.com/pocket-chef",
    image: "assets/images/placeholder.png"
  }
];

const clothing = [
  {
    title: "QP Zone Tee (Blue/Pink Gradient)",
    price: 24.00,
    blurb: "Soft cotton tee with The QP Zone gradient.",
    image: "assets/images/placeholder.png",
    buyUrl: "#"
  },
  {
    title: "QP Dad Hat",
    price: 18.00,
    blurb: "Clean stitch, low profile.",
    image: "assets/images/placeholder.png",
    buyUrl: "#"
  },
  {
    title: "QP Hoodie (Midnight)",
    price: 42.00,
    blurb: "Cozy heavyweight with chest logo.",
    image: "assets/images/placeholder.png",
    buyUrl: "#"
  }
];

const books = [
  {
    title: "Creativity Unlocked",
    blurb: "Short, practical exercises to spark ideas daily.",
    link: "https://example.com/creativity-unlocked",
    image: "assets/images/placeholder.png"
  },
  {
    title: "The Flow of Focus",
    blurb: "A friendly guide to deep work in a noisy world.",
    link: "https://example.com/flow-of-focus",
    image: "assets/images/placeholder.png"
  },
  {
    title: "Pixels & People",
    blurb: "Stories from indie creators building online.",
    link: "https://example.com/pixels-people",
    image: "assets/images/placeholder.png"
  }
];

// Render helpers
const el = (html) => {
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
};

function renderCards(items, withPrice=false) {
  return items.map(item => {
    const price = withPrice ? `<div class="price">$${item.price.toFixed(2)}</div>` : "";
    const action = withPrice
      ? `<a class="btn" href="${item.buyUrl}" target="_blank" rel="noopener">Buy</a>`
      : `<a class="btn btn-ghost" href="${item.link}" target="_blank" rel="noopener">Learn more</a>`;

    return el(`
      <article class="card">
        <img src="${item.image}" alt="${item.title} image" />
        <h4>${item.title}</h4>
        <p>${item.blurb}</p>
        ${price}
        ${action}
      </article>
    `);
  });
}

function mountGrids() {
  const gamesGrid = document.getElementById("games-grid");
  const clothingGrid = document.getElementById("clothing-grid");
  const booksGrid = document.getElementById("books-grid");

  renderCards(games).forEach(card => gamesGrid.appendChild(card));
  renderCards(clothing, true).forEach(card => clothingGrid.appendChild(card));
  renderCards(books).forEach(card => booksGrid.appendChild(card));
}

// Email form UX (works nicely with services like Formspree)
function initEmailForm() {
  const form = document.getElementById("email-form");
  const msg = document.getElementById("form-msg");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    msg.textContent = "Submitting…";

    try {
      const formData = new FormData(form);
      const res = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        msg.textContent = "Thanks! Please check your inbox for confirmation.";
      } else {
        msg.textContent = "Something went wrong. Please try again.";
      }
    } catch (err) {
      msg.textContent = "Network error. Please try again.";
    }
  });
}

// Background music (respect browser autoplay policies)
function initAudio() {
  const audio = document.getElementById("bg-audio");
  const toggle = document.getElementById("music-toggle");

  let isPlaying = false;

  function updateButton() {
    toggle.textContent = isPlaying ? "⏸ Pause Music" : "▶ Play Music";
  }

  toggle.addEventListener("click", async () => {
    try {
      if (!isPlaying) {
        await audio.play();     // user‑initiated play → allowed with sound
        isPlaying = true;
      } else {
        audio.pause();
        isPlaying = false;
      }
      updateButton();
    } catch (err) {
      alert("Your browser blocked autoplay. Click again to start the music.");
    }
  });

  updateButton();
}

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  mountGrids();
  initEmailForm();
  initAudio();
  setYear();
});

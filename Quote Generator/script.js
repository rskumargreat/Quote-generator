/*
  Quote Generator Logic
  ---------------------
  - We keep an array of quote objects: { text, author }.
  - We keep an array of gradient background strings.
  - When the "New Quote" button is clicked:
      1. Fade the card out.
      2. Change the quote + background.
      3. Fade the card back in.
  - We also support:
      * Copy Quote
      * Tweet Quote
*/

// ===== Data: list of quotes (at least 15), each with its own themed image =====
const quotes = [
  {
    text: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
    // Action-focused city sunrise (Unsplash)
    image:
      "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    // Stormy but hopeful sky (Pexels)
    image:
      "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    // Long path in the woods (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2015/11/07/11/21/forest-1031022_1280.jpg",
  },
  {
    text: "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs",
    // Road heading into the horizon (Pexels)
    image:
      "https://images.pexels.com/photos/1034662/pexels-photo-1034662.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "Whether you think you can or you think you can’t, you’re right.",
    author: "Henry Ford",
    // Mountain peak symbolizing mindset (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2016/11/14/03/16/mountain-1822094_1280.jpg",
  },
  {
    text: "I am not a product of my circumstances. I am a product of my decisions.",
    author: "Stephen R. Covey",
    // Crossing paths from above (Picsum)
    image:
      "https://picsum.photos/id/1036/1600/900",
  },
  {
    text: "Everything you’ve ever wanted is sitting on the other side of fear.",
    author: "George Addair",
    // Cliff above the sea (Unsplash)
    image:
      "https://images.unsplash.com/photo-1500534318100-bbd0e191d763?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "Hardships often prepare ordinary people for an extraordinary destiny.",
    author: "C.S. Lewis",
    // Dramatic mountains and clouds (Pexels)
    image:
      "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi",
    // Sunrise over hills (new day) (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2016/09/23/19/50/sunrise-1695750_1280.jpg",
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan",
    // Vast starry sky (big dreams) (Unsplash)
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "If you can dream it, you can do it.",
    author: "Walt Disney",
    // Calm ocean horizon (open possibilities) (Pexels)
    image:
      "https://images.pexels.com/photos/210205/pexels-photo-210205.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "Don’t watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    // Sun moving across sky (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2016/11/29/05/08/beach-1867271_1280.jpg",
  },
  {
    text: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
    // Simple open field (Picsum)
    image:
      "https://picsum.photos/id/1016/1600/900",
  },
  {
    text: "Believe you can and you’re halfway there.",
    author: "Theodore Roosevelt",
    // Trail climbing upward (Unsplash)
    image:
      "https://images.unsplash.com/photo-1500534311470-728d3271e106?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson",
    // Misty layered mountains (past and future) (Pexels)
    image:
      "https://images.pexels.com/photos/1323550/pexels-photo-1323550.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "Opportunities don't happen, you create them.",
    author: "Chris Grosser",
    // City skyline with sunrise (created opportunities) (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2015/06/19/21/24/avenue-815297_1280.jpg",
  },
  {
    text: "Difficulties in life are intended to make us better, not bitter.",
    author: "Dan Reeves",
    // Rough sea with light breaking through (Unsplash)
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "Keep your face always toward the sunshine—and shadows will fall behind you.",
    author: "Walt Whitman",
    // Person facing the sun (Pexels)
    image:
      "https://images.pexels.com/photos/103127/pexels-photo-103127.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "It always seems impossible until it’s done.",
    author: "Nelson Mandela",
    // Steep mountain climb (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2016/03/09/09/59/people-1245959_1280.jpg",
  },
  {
    text: "You are never too old to set another goal or to dream a new dream.",
    author: "C.S. Lewis",
    // Open road into the distance (Picsum)
    image:
      "https://picsum.photos/id/1043/1600/900",
  },
  {
    text: "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.",
    author: "Roy T. Bennett",
    // Night sky full of stars (dreams) (Unsplash)
    image:
      "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "Act as if what you do makes a difference. It does.",
    author: "William James",
    // Hand reaching toward light (Pexels)
    image:
      "https://images.pexels.com/photos/3016141/pexels-photo-3016141.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "The only limit to our realization of tomorrow is our doubts of today.",
    author: "Franklin D. Roosevelt",
    // Sunrise over clouds (limitless sky) (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2018/01/15/07/51/mountains-3082439_1280.jpg",
  },
  {
    text: "Go confidently in the direction of your dreams. Live the life you have imagined.",
    author: "Henry David Thoreau",
    // Person walking on a path toward mountains (Unsplash)
    image:
      "https://images.unsplash.com/photo-1500534311470-728d3271e106?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "Everything you can imagine is real.",
    author: "Pablo Picasso",
    // Colorful sky over landscape (Pexels)
    image:
      "https://images.pexels.com/photos/462146/pexels-photo-462146.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "The only way to achieve the impossible is to believe it is possible.",
    author: "Charles Kingsleigh",
    // Lone figure looking at vast horizon (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2016/11/21/16/01/adventure-1840310_1280.jpg",
  },
  {
    text: "Small steps every day add up to big results.",
    author: "Unknown",
    // Footsteps on a sandy path (Picsum)
    image:
      "https://picsum.photos/id/1056/1600/900",
  },
  {
    text: "Sometimes when you’re in a dark place you think you’ve been buried, but you’ve actually been planted.",
    author: "Christine Caine",
    // Light breaking through forest darkness (Unsplash)
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    text: "Rise above the storm and you will find the sunshine.",
    author: "Mario Fernández",
    // Sunlight above storm clouds (Pexels)
    image:
      "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    text: "If you want the rainbow, you have to put up with the rain.",
    author: "Dolly Parton",
    // Rainbow over a valley (Pixabay)
    image:
      "https://cdn.pixabay.com/photo/2016/02/13/12/26/rainbow-1197769_1280.jpg",
  },
  {
    text: "Your life is your message to the world. Make sure it’s inspiring.",
    author: "Unknown",
    // Wide landscape with bright horizon (Picsum)
    image:
      "https://picsum.photos/id/1022/1600/900",
  },
];

// ===== DOM elements =====
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const quoteCardEl = document.getElementById("quote-card");

const newQuoteBtn = document.getElementById("new-quote-btn");
const copyQuoteBtn = document.getElementById("copy-quote-btn");
const tweetQuoteBtn = document.getElementById("tweet-quote-btn");

// We build a shuffled queue of quote indices so that
// every quote (and image) is shown once before any repeat.
let shuffledQuoteIndices = [];

/**
 * Fill and shuffle the indices array using Fisher–Yates.
 */
function refillShuffledQuotes() {
  shuffledQuoteIndices = quotes.map((_, index) => index);

  for (let i = shuffledQuoteIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffledQuoteIndices[i];
    shuffledQuoteIndices[i] = shuffledQuoteIndices[j];
    shuffledQuoteIndices[j] = temp;
  }
}

/**
 * Get the next quote index from the shuffled queue.
 * When we've shown all quotes, we reshuffle.
 */
function getNextQuoteIndex() {
  if (shuffledQuoteIndices.length === 0) {
    refillShuffledQuotes();
  }
  // Pop gives us a random-like order but guarantees each one is used once
  return shuffledQuoteIndices.pop();
}

/**
 * Update the quote text/author and the background.
 * This function also manages the fade-out / fade-in animation.
 */
function showNewQuote() {
  // Add fade-out class (CSS will animate opacity and position)
  quoteCardEl.classList.add("fade-out");

  // After the fade-out animation time, swap the content and fade in.
  // This delay (400ms) should match the CSS transition duration.
  setTimeout(() => {
    // ===== Pick a new quote (and its matching image) in a shuffled order =====
    const quoteIndex = getNextQuoteIndex();
    const selectedQuote = quotes[quoteIndex];

    // Update text on the card
    quoteTextEl.textContent = selectedQuote.text;
    quoteAuthorEl.textContent = selectedQuote.author;

    // Apply the quote's image as the background.
    // We only change backgroundImage so that size/position stay controlled by CSS.
    const selectedBackgroundUrl = selectedQuote.image;
    document.body.style.backgroundImage = `url('${selectedBackgroundUrl}')`;

    // Remove fade-out to fade back in
    quoteCardEl.classList.remove("fade-out");
  }, 400);
}

/**
 * Helper that returns the full quote string: "Text" — Author
 */
function getCurrentQuoteString() {
  const text = quoteTextEl.textContent.trim();
  const author = quoteAuthorEl.textContent.replace(/^—\s*/, "").trim();
  return `"${text}" — ${author}`;
}

/**
 * Copy the current quote to the clipboard.
 */
function copyCurrentQuote() {
  const quoteString = getCurrentQuoteString();

  // Modern clipboard API (works in most modern browsers)
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(quoteString)
      .then(() => {
        // Simple feedback using alert to keep it beginner-friendly
        alert("Quote copied to clipboard!");
      })
      .catch(() => {
        alert("Unable to copy quote. Please try again.");
      });
  } else {
    // Fallback method for very old browsers
    const textArea = document.createElement("textarea");
    textArea.value = quoteString;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand("copy");
      alert("Quote copied to clipboard!");
    } catch (err) {
      alert("Unable to copy quote. Please try again.");
    }
    document.body.removeChild(textArea);
  }
}

/**
 * Open Twitter with a pre-filled tweet containing the current quote.
 */
function tweetCurrentQuote() {
  const quoteString = getCurrentQuoteString();
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    quoteString
  )}&hashtags=inspiration,quotes`;
  window.open(twitterUrl, "_blank");
}

// ===== Event listeners =====
newQuoteBtn.addEventListener("click", showNewQuote);
copyQuoteBtn.addEventListener("click", copyCurrentQuote);
tweetQuoteBtn.addEventListener("click", tweetCurrentQuote);

// ===== Initial quote when the page loads =====
window.addEventListener("DOMContentLoaded", () => {
  showNewQuote();
});

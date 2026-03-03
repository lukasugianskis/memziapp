// Array of review objects
const reviews = [
  {
    name: "Tamanna",
    handle: "@tmnastudyhub",
    avatar: "https://i.pravatar.cc/50?img=12",
    platform: "instagram",
    text: "Memzi is the only reason I'm passing bio rn. Spaced repetition is a GAME CHANGER fr. 🌼",
    date: "December 20, 2024"
  },
  {
    name: "Missy C",
    handle: "@missypiggie",
    avatar: "https://i.pravatar.cc/50?img=47",
    platform: "x",
    text: "Just aced my chem mock. What is this Memzi witchcraft? Lowkey carrying my grades.",
    date: "March 19, 2024"
  },
  {
    name: "rini's studygram",
    handle: "@everyrinidays",
    avatar: "https://i.pravatar.cc/50?img=7",
    platform: "instagram",
    text: "Memzi got me that A+ in history 😳✨ It's so easy to make cards from IGCSE notes.",
    date: "December 21, 2024"
  },
  {
    name: "Vitoria Azevedo",
    handle: "@vitoriaazevedoc",
    avatar: "https://i.pravatar.cc/50?img=13",
    platform: "instagram",
    text: "Studying smarter, not harder = Memzi. Active recall is king. Periodt.",
    date: "December 22, 2024"
  },
  {
    name: "Sarah Cate",
    handle: "@sarahsuprem3",
    avatar: "https://i.pravatar.cc/50?img=17",
    platform: "x",
    text: "French vocab? Saved by Memzi. Je suis surviving IGCSE because of this app. 🇫🇷",
    date: "December 23, 2024"
  },
  {
    name: "Andrea",
    handle: "@iamanclaire",
    avatar: "https://i.pravatar.cc/50?img=23",
    platform: "x",
    text: "The Memzi app theme is so aesthetic 💖 Makes revising less of a villain arc.",
    date: "December 25, 2024"
  },
  {
    name: "Gi",
    handle: "@giiwstudies",
    avatar: "https://i.pravatar.cc/50?img=33",
    platform: "x",
    text: "Memzi for IGCSE vocab? Elite. My grades are finally slaying.",
    date: "December 26, 2024"
  },
  {
    name: "Kai",
    handle: "@kai.stems",
    avatar: "https://i.pravatar.cc/50?img=2",
    platform: "instagram",
    text: "Found Memzi last week. Already feeling delusionally confident for physics. It's that good.",
    date: "January 5, 2025"
  },
  {
    name: "Leo",
    handle: "@leography",
    avatar: "https://i.pravatar.cc/50?img=29",
    platform: "x",
    text: "Memzi's algorithm knows when I'm about to forget something. Spooky but I'm not complaining.",
    date: "January 8, 2025"
  },
  {
    name: "Zara",
    handle: "@zlearns",
    avatar: "https://i.pravatar.cc/50?img=44",
    platform: "instagram",
    text: "IGCSE revision on Memzi >>> mindlessly rereading notes. Actually works.",
    date: "January 10, 2025"
  },
  {
    name: "Dev",
    handle: "@dev.codes",
    avatar: "https://i.pravatar.cc/50?img=18",
    platform: "x",
    text: "Me trying to remember formulas vs Memzi reminding me. Thank u, next.",
    date: "January 12, 2025"
  },
  {
    name: "Maya",
    handle: "@mayapages",
    avatar: "https://i.pravatar.cc/50?img=36",
    platform: "instagram",
    text: "Memzi is the only study app I haven't abandoned after 3 days. Big win.",
    date: "January 15, 2025"
  },
  {
    name: "Alex",
    handle: "@alex.fluent",
    avatar: "https://i.pravatar.cc/50?img=5",
    platform: "x",
    text: "Memzi for IGCSE languages? Chef's kiss. Actually remember the words now.",
    date: "January 18, 2025"
  },
  {
    name: "Jaden",
    handle: "@jay.dubs",
    avatar: "https://i.pravatar.cc/50?img=22",
    platform: "instagram",
    text: "The way Memzi schedules reviews... it's giving genius. My brain is finally organized.",
    date: "January 20, 2025"
  },
  {
    name: "Priya",
    handle: "@priyarevisions",
    avatar: "https://i.pravatar.cc/50?img=11",
    platform: "x",
    text: "Memzi made econ revision kinda fun? I feel like I've hacked the system.",
    date: "January 22, 2025"
  },
  {
    name: "Sam",
    handle: "@sam.tests",
    avatar: "https://i.pravatar.cc/50?img=50",
    platform: "instagram",
    text: "10/10 would recommend Memzi to anyone drowning in IGCSE content. Lifesaver.",
    date: "January 25, 2025"
  },
  {
    name: "Riley",
    handle: "@rileyreads",
    avatar: "https://i.pravatar.cc/50?img=31",
    platform: "x",
    text: "Literally how did I study before Memzi? Dark ages fr.",
    date: "January 28, 2025"
  },
  {
    name: "Ethan",
    handle: "@ethan.chem",
    avatar: "https://i.pravatar.cc/50?img=9",
    platform: "instagram",
    text: "Memzi's reminders are like a polite friend telling you to study. Needed.",
    date: "February 1, 2025"
  },
  {
    name: "Chloe",
    handle: "@chloestudies",
    avatar: "https://i.pravatar.cc/50?img=15",
    platform: "x",
    text: "My Memzi streak is the only streak I care about now. Competitive revision mode ON.",
    date: "February 3, 2025"
  },
  {
    name: "Jordan",
    handle: "@jordan.ig",
    avatar: "https://i.pravatar.cc/50?img=40",
    platform: "instagram",
    text: "Made flashcards for entire IGCSE bio syllabus in an hour on Memzi. Efficiency unlocked.",
    date: "February 5, 2025"
  },
  {
    name: "Taylor",
    handle: "@taylorswiftie",
    avatar: "https://i.pravatar.cc/50?img=27",
    platform: "x",
    text: "Memzi > all other revision sites. It's not even close. Bye bye cramming.",
    date: "February 8, 2025"
  },
  {
    name: "Morgan",
    handle: "@morgan.notes",
    avatar: "https://i.pravatar.cc/50?img=34",
    platform: "instagram",
    text: "The retention stats on Memzi are so satisfying. Watch my knowledge go brrr.",
    date: "February 10, 2025"
  },
  {
    name: "Casey",
    handle: "@casey.crams",
    avatar: "https://i.pravatar.cc/50?img=6",
    platform: "x",
    text: "Memzi is the dopamine hit of checking off review cards. Addicted to studying???",
    date: "February 12, 2025"
  },
  {
    name: "Blake",
    handle: "@blake.b",
    avatar: "https://i.pravatar.cc/50?img=25",
    platform: "instagram",
    text: "Importing from Quizlet to Memzi was a smooth move. Now I actually remember stuff.",
    date: "February 14, 2025"
  },
  {
    name: "Skyler",
    handle: "@skyhighgrades",
    avatar: "https://i.pravatar.cc/50?img=48",
    platform: "x",
    text: "Memzi for last-minute IGCSE revision? Actually works. No cap.",
    date: "February 16, 2025"
  },
  {
    name: "Drew",
    handle: "@drewitall",
    avatar: "https://i.pravatar.cc/50?img=19",
    platform: "instagram",
    text: "The UI of Memzi is so clean. Makes me want to open the app. Reverse psychology win.",
    date: "February 18, 2025"
  },
  {
    name: "Frankie",
    handle: "@frankie.facts",
    avatar: "https://i.pravatar.cc/50?img=42",
    platform: "x",
    text: "Memzi's spaced repetition explained my whole grade glow-up. I see the vision.",
    date: "February 20, 2025"
  },
  {
    name: "Jordan P",
    handle: "@j.p.memo",
    avatar: "https://i.pravatar.cc/50?img=3",
    platform: "instagram",
    text: "Shared my Memzi deck with friends. We're all winning together. Good vibes.",
    date: "February 22, 2025"
  },
  {
    name: "Avery",
    handle: "@avery.studies",
    avatar: "https://i.pravatar.cc/50?img=16",
    platform: "x",
    text: "Memzi on phone + laptop is the seamless revision dream. No excuses.",
    date: "February 24, 2025"
  },
  {
    name: "Rowan",
    handle: "@rowan.revises",
    avatar: "https://i.pravatar.cc/50?img=38",
    platform: "instagram",
    text: "Finally an app that gets how IGCSE students need to study. Memzi is the one.",
    date: "February 26, 2025"
  }
];

// Function to render reviews dynamically
function renderReviews() {
  const topRow = document.querySelector('.top-row');
  const bottomRow = document.querySelector('.bottom-row');

  reviews.forEach((review, index) => {
    const card = document.createElement('div');
    card.classList.add('review-card');
    card.innerHTML = `
      <div class="user-info">
        <img src="${review.avatar}" alt="${review.name}" class="user-avatar">
        <div class="user-name">
          <strong>${review.name}</strong>
          <span>${review.handle}</span>
        </div>
        <img src="${review.platform === 'instagram' ? 'instagram.png' : 'x.png'}" 
             alt="${review.platform}" class="platform-icon">
      </div>
      <p class="review-text">${review.text}</p>
      <span class="review-date">${review.date}</span>
    `;

    // Split evenly: first half top row, second half bottom row
    if (index % 2 === 0) {
      topRow.appendChild(card);
    } else {
      bottomRow.appendChild(card);
    }
  });
}

function buildInfiniteRow(row) {
  const originals = Array.from(row.children);

  // Clear row
  row.innerHTML = "";

  // Create three copies: LEFT | ORIGINAL | RIGHT
  const left = originals.map(card => card.cloneNode(true));
  const center = originals.map(card => card.cloneNode(true));
  const right = originals.map(card => card.cloneNode(true));

  left.forEach(card => row.appendChild(card));
  center.forEach(card => row.appendChild(card));
  right.forEach(card => row.appendChild(card));

  // Move scroll origin to center set
  const width = originals.reduce((sum, c) => sum + c.offsetWidth + 20, 0);
  row.dataset.centerOffset = width;
}

// Call render on DOM load
document.addEventListener('DOMContentLoaded', renderReviews);

window.addEventListener("load", () => {
  renderReviews();

  buildInfiniteRow(document.querySelector(".top-row"));
  buildInfiniteRow(document.querySelector(".bottom-row"));
});
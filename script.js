/* ── DATA ── */
const movies = [
  {
    id: 0,
    title: "STRANGER THINGS",
    desc: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    year: "2024", rating: "TV-14", seasons: "4 Seasons",
    match: "97%",
    cast: "Millie Bobby Brown, Finn Wolfhard, Winona Ryder",
    genre: "Sci-Fi, Horror, Drama",
    img: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1800&q=80",
  },
  {
    id: 1,
    title: "THE CROWN",
    desc: "This drama follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    year: "2023", rating: "TV-MA", seasons: "6 Seasons",
    match: "95%",
    cast: "Claire Foy, Olivia Colman, Imelda Staunton",
    genre: "Drama, History, Biography",
    img: "https://images.unsplash.com/photo-1561406636-b80293969660?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1561406636-b80293969660?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1561406636-b80293969660?w=1800&q=80",
  },
  {
    id: 2,
    title: "DARK",
    desc: "A family saga with a supernatural twist, set in a German town where the disappearance of two children exposes the relationships among four families.",
    year: "2022", rating: "TV-MA", seasons: "3 Seasons",
    match: "98%",
    cast: "Louis Hofmann, Oliver Masucci, Karoline Eichhorn",
    genre: "Sci-Fi, Thriller, Mystery",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1800&q=80",
  },
  {
    id: 3,
    title: "OZARK",
    desc: "A financial advisor drags his family from Chicago to the Missouri Ozarks, where he must launder $500 million in five years to appease a drug boss.",
    year: "2023", rating: "TV-MA", seasons: "4 Seasons",
    match: "93%",
    cast: "Jason Bateman, Laura Linney, Sofia Hublitz",
    genre: "Crime, Drama, Thriller",
    img: "https://images.unsplash.com/photo-1580824456624-17a1acae81c7?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1580824456624-17a1acae81c7?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1580824456624-17a1acae81c7?w=1800&q=80",
  },
  {
    id: 4,
    title: "SQUID GAME",
    desc: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes.",
    year: "2023", rating: "TV-MA", seasons: "2 Seasons",
    match: "96%",
    cast: "Lee Jung-jae, Park Hae-soo, Wi Ha-jun",
    genre: "Thriller, Drama, Action",
    img: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=1800&q=80",
  },
  {
    id: 5,
    title: "MONEY HEIST",
    desc: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his bold plan.",
    year: "2021", rating: "TV-MA", seasons: "5 Seasons",
    match: "94%",
    cast: "Álvaro Morte, Itziar Ituño, Jaime Lorente",
    genre: "Crime, Thriller, Drama",
    img: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1574169208507-84376144848b?w=1800&q=80",
  },
  {
    id: 6,
    title: "PEAKY BLINDERS",
    desc: "A gangster family epic set in 1919 Birmingham, England, and centred on a gang who sew razor blades in the peaks of their caps.",
    year: "2022", rating: "TV-MA", seasons: "6 Seasons",
    match: "96%",
    cast: "Cillian Murphy, Helen McCrory, Paul Anderson",
    genre: "Crime, Drama, Historical",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80",
  },
  {
    id: 7,
    title: "THE WITCHER",
    desc: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    year: "2023", rating: "TV-MA", seasons: "3 Seasons",
    match: "91%",
    cast: "Henry Cavill, Anya Chalotra, Freya Allan",
    genre: "Fantasy, Action, Adventure",
    img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1800&q=80",
  },
  {
    id: 8,
    title: "WEDNESDAY",
    desc: "Smart, sarcastic Wednesday Addams investigates a murder spree while making new friends — and enemies — at Nevermore Academy.",
    year: "2023", rating: "TV-14", seasons: "2 Seasons",
    match: "92%",
    cast: "Jenna Ortega, Gwendoline Christie, Percy Hynes White",
    genre: "Mystery, Comedy, Horror",
    img: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=1800&q=80",
  },
  {
    id: 9,
    title: "NARCOS",
    desc: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar, as well as the many other drug kingpins who plagued the country.",
    year: "2017", rating: "TV-MA", seasons: "3 Seasons",
    match: "95%",
    cast: "Wagner Moura, Boyd Holbrook, Pedro Pascal",
    genre: "Crime, Drama, Biography",
    img: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1800&q=80",
  },
  {
    id: 10,
    title: "BLACK MIRROR",
    desc: "An anthology series exploring a twisted, high-tech near-future where humanity's greatest innovations and darkest instincts collide.",
    year: "2023", rating: "TV-MA", seasons: "6 Seasons",
    match: "93%",
    cast: "Various Actors",
    genre: "Sci-Fi, Thriller, Drama",
    img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1800&q=80",
  },
  {
    id: 11,
    title: "BRIDGE OF SPIES",
    desc: "During the Cold War, an American lawyer is recruited to defend an arrested Soviet spy in court, and then help the CIA facilitate an exchange.",
    year: "2015", rating: "PG-13",
    match: "91%",
    cast: "Tom Hanks, Mark Rylance, Amy Ryan",
    genre: "Drama, History, Thriller",
    img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&q=70",
    heroImg: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1800&q=80",
  },
];

// Row configs: [title, indices]
const rows = {
  "trending":    [0, 1, 2, 3, 4, 5, 6, 7],
  "top-picks":   [4, 5, 6, 7, 8, 9, 10, 11],
  "action":      [7, 6, 5, 4, 3, 2, 1, 0],
  "acclaimed":   [2, 3, 8, 9, 10, 11, 0, 1],
};

let myList = [];
let activeMovieIndex = 0;

/* ── RENDER CARDS ── */
function renderRows() {
  Object.entries(rows).forEach(([rowId, indices]) => {
    const container = document.getElementById(rowId);
    if (!container) return;
    container.innerHTML = '';
    indices.forEach((idx, pos) => {
      const m = movies[idx];
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${m.thumb}" alt="${m.title}" loading="lazy" />
        ${rowId === 'trending' ? `<div class="card-rank">${pos + 1}</div>` : ''}
        <div class="card-overlay">
          <div class="card-title">${m.title}</div>
          <div class="card-actions">
            <button class="card-btn play" onclick="event.stopPropagation(); showToast('Playing ${m.title}...')">&#9654;</button>
            <button class="card-btn add" onclick="event.stopPropagation(); addToMyList(${m.id})">+</button>
            <button class="card-btn like" onclick="event.stopPropagation(); showToast('Liked!')">&#128077;</button>
            <button class="card-btn info" onclick="event.stopPropagation(); openModal(${m.id})">&#10549;</button>
          </div>
          <div class="card-meta">
            <span class="card-match">${m.match} Match</span>
            <span class="card-tag">${m.rating || 'TV-MA'}</span>
            <span class="card-tag">${m.seasons || 'Movie'}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => openModal(m.id));
      container.appendChild(card);
    });
  });
}

/* ── SLIDER ── */
function slide(rowId, dir) {
  const container = document.getElementById(rowId);
  if (!container) return;
  const scrollAmt = 460;
  container.scrollBy({ left: dir * scrollAmt, behavior: 'smooth' });
}

/* ── NAVBAR SCROLL ── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── MODAL ── */
function openModal(id) {
  const m = movies[id];
  if (!m) return;

  document.getElementById('modalTitle').textContent = m.title;
  document.getElementById('modalDesc').textContent = m.desc;
  document.getElementById('modalCast').textContent = m.cast;
  document.getElementById('modalGenre').textContent = m.genre;

  const metaEl = document.getElementById('modalMeta');
  metaEl.innerHTML = `
    <span class="modal-match">${m.match} Match</span>
    <span class="modal-year">${m.year}</span>
    <span class="modal-rating">${m.rating || 'TV-MA'}</span>
    ${m.seasons ? `<span class="modal-seasons">${m.seasons}</span>` : ''}
  `;

  const hero = document.getElementById('modalHero');
  hero.style.backgroundImage = `url('${m.img}')`;

  const myListBtn = document.getElementById('myListBtn');
  myListBtn.textContent = myList.includes(id) ? '✓' : '+';
  myListBtn.className = myList.includes(id) ? 'modal-icon-btn added' : 'modal-icon-btn';
  myListBtn.onclick = () => { toggleMyList(id); };

  // Similar
  const grid = document.getElementById('similarGrid');
  grid.innerHTML = '';
  const similar = movies.filter(x => x.id !== id).slice(0, 6);
  similar.forEach(s => {
    const el = document.createElement('div');
    el.className = 'similar-card';
    el.innerHTML = `
      <img src="${s.thumb}" alt="${s.title}" loading="lazy"/>
      <div class="similar-card-info">
        <div class="similar-card-title">${s.title}</div>
        <div class="similar-card-desc">${s.desc.slice(0, 80)}...</div>
      </div>
    `;
    el.addEventListener('click', () => openModal(s.id));
    grid.appendChild(el);
  });

  const overlay = document.getElementById('modalOverlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modalOverlay') && !e.target.classList.contains('modal-close')) return;
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ── MY LIST ── */
function addToMyList(id) {
  if (myList.includes(id)) {
    showToast('Already in My List');
    return;
  }
  myList.push(id);
  showToast('Added to My List ✓');
}

function toggleMyList(id) {
  if (myList.includes(id)) {
    myList = myList.filter(x => x !== id);
    showToast('Removed from My List');
  } else {
    myList.push(id);
    showToast('Added to My List ✓');
  }
  const btn = document.getElementById('myListBtn');
  btn.textContent = myList.includes(id) ? '✓' : '+';
  btn.className = myList.includes(id) ? 'modal-icon-btn added' : 'modal-icon-btn';
}

/* ── TOAST ── */
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ── SEARCH ── */
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  const allCards = document.querySelectorAll('.card');
  if (!q) {
    allCards.forEach(c => c.style.opacity = '1');
    return;
  }
  Object.entries(rows).forEach(([rowId, indices]) => {
    const container = document.getElementById(rowId);
    const cards = container.querySelectorAll('.card');
    indices.forEach((idx, pos) => {
      const m = movies[idx];
      const match = m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q);
      cards[pos].style.opacity = match ? '1' : '0.2';
    });
  });
});

/* ── HERO CYCLE ── */
const heroMovies = [0, 4, 2, 6];
let heroIdx = 0;

function cycleHero() {
  heroIdx = (heroIdx + 1) % heroMovies.length;
  const m = movies[heroMovies[heroIdx]];
  const heroBg = document.querySelector('.hero-bg');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDesc');

  heroBg.style.transition = 'opacity 1s ease';
  heroBg.style.opacity = '0';

  setTimeout(() => {
    heroBg.style.backgroundImage = `url('${m.heroImg}')`;
    heroBg.style.opacity = '1';
  }, 1000);

  heroTitle.style.opacity = '0';
  heroDesc.style.opacity = '0';
  setTimeout(() => {
    heroTitle.textContent = m.title;
    heroDesc.textContent = m.desc;
    heroTitle.style.transition = 'opacity 0.8s ease';
    heroDesc.style.transition = 'opacity 0.8s ease';
    heroTitle.style.opacity = '1';
    heroDesc.style.opacity = '1';
  }, 900);
}

setInterval(cycleHero, 7000);

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderRows();
});

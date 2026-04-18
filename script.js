const artists = [
  {
    name: 'Taylor Swift',
    description: 'Taylor Swift — country and pop storytelling.',
    image: './images/taylor_swift.webp',
    songs: [
      { title: 'White Horse', album: 'Fearless', audio: './audio/Taylor_Swift_-_White_Horse.mp3' },
      { title: 'Love Story', album: 'Fearless', audio: './audio/Taylor_Swift_-_Love_Story.mp3' },
      { title: 'Enchanted', album: 'Speak Now', audio: './audio/Taylor_Swift_-_Enchanted.mp3' },
      { title: 'All Too Well', album: 'Red', audio: './audio/Taylor_Swift_-_All_Too_Well.mp3' },
      { title: 'Foolish One', album: 'Midnights', audio: './audio/Taylor_Swift_-_Foolish_One.mp3' }
    ]
  },
  {
    name: 'December Avenue',
    description: 'December Avenue — heartfelt OPM rock with emotional depth.',
    image: './images/december_avenue.jpg',
    songs: [
      { title: 'Saksi Ang Langit', album: 'December Avenue', audio: './audio/December_Avenue_-_Saksi_Ang_Langit.mp3' },
      { title: 'Eroplanong Papel', album: 'December Avenue', audio: './audio/December_Avenue_-_Eroplanong_Papel.mp3' },
      { title: 'Huling Sandali', album: 'December Avenue', audio: './audio/December_Avenue_-_Huling_Sandali.mp3' },
      { title: 'Sa Ngalan Ng Pag-ibig', album: 'December Avenue', audio: './audio/December_Avenue_-_Sa_Ngalan_Ng_Pag-ibig.mp3' },
      { title: 'Bulong', album: 'December Avenue', audio: './audio/December_Avenue_-_Bulong.mp3' }
    ]
  },
  {
    name: 'Ruth B',
    description: 'Ruth B — indie pop with poetic, dreamy vocals.',
    image: './images/ruth_b.jpg',
    songs: [
      { title: 'Dandelions', album: 'Colour Theory', audio: './audio/Ruth_B_-_Dandelions.mp3' },
      { title: 'Superficial Love', album: 'Colour Theory', audio: './audio/Ruth_B_-_Superficial_Love.mp3' },
      { title: '28', album: 'Colour Theory', audio: './audio/Ruth_B_-_28.mp3' },
      { title: 'Lost Boy', album: 'Safe Haven', audio: './audio/Ruth_B_-_Lost_Boy.mp3' },
      { title: 'If by Chance', album: 'Colour Theory', audio: './audio/Ruth_B_-_If_by_Chance.mp3' }
    ]
  },
  {
    name: 'Anne-Marie',
    description: 'Anne-Marie — upbeat pop with infectious melodies.',
    image: './images/anne_marie.jpg',
    songs: [
      { title: '2002', album: 'Speak Your Mind', audio: './audio/Anne-Marie_-_2002.mp3' },
      { title: 'Friends', album: 'Speak Your Mind', audio: './audio/Anne-Marie_-_Friends.mp3' },
      { title: 'Birthday', album: 'Speak Your Mind', audio: './audio/Anne-Marie_-_Birthday.mp3' },
      { title: 'Alarm', album: 'Speak Your Mind', audio: './audio/Anne-Marie_-_Alarm.mp3' },
      { title: 'Ciao Adios', album: 'Speak Your Mind', audio: './audio/Anne-Marie_-_Ciao_Adios.mp3' }
    ]
  },
  {
    name: 'Dua Lipa',
    description: 'Dua Lipa — powerful pop vocals with dance-floor energy.',
    image: './images/dua_lipa.jpg',
    songs: [
      { title: 'IDGAF', album: 'Self-Titled', audio: './audio/Dua_Lipa_-_IDGAF.mp3' },
      { title: 'New Rules', album: 'Self-Titled', audio: './audio/Dua_Lipa_-_New_Rules.mp3' },
      { title: 'One Kiss', album: 'Self-Titled', audio: './audio/Dua_Lipa_-_One_Kiss.mp3' },
      { title: 'Training Season', album: 'Future Nostalgia', audio: './audio/Dua_Lipa_-_Training_Season.mp3' },
      { title: 'Dance the Night', album: 'Future Nostalgia', audio: './audio/Dua_Lipa_-_Dance_the_Night.mp3' }
    ]
  }
];

const artistCardsContainer = document.getElementById('artist-cards');
const songListElement = document.getElementById('song-list');
const playlistSubtitle = document.getElementById('playlist-subtitle');
const trackTitleElement = document.getElementById('track-title');
const artistNameElement = document.getElementById('artist-name');
const audioPlayer = document.getElementById('audio-player');
const shuffleButton = document.getElementById('shuffle-btn');
const nextButton = document.getElementById('next-btn');
const backToTopButton = document.getElementById('back-to-top');

let activeArtistIndex = 0;
let activeSongIndex = 0;

audioPlayer.addEventListener('play', () => {
  document.body.classList.add('music-playing');
});

audioPlayer.addEventListener('pause', () => {
  document.body.classList.remove('music-playing');
});

audioPlayer.addEventListener('ended', () => {
  document.body.classList.remove('music-playing');
});

if (shuffleButton) {
  shuffleButton.addEventListener('click', shuffleTrack);
}

if (nextButton) {
  nextButton.addEventListener('click', nextTrack);
}

// Back to top button functionality
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopButton.classList.add('show');
  } else {
    backToTopButton.classList.remove('show');
  }
});

backToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

function renderArtists() {
  artistCardsContainer.innerHTML = '';

  artists.forEach((artist, index) => {
    const card = document.createElement('article');
    card.className = 'artist-card';
    card.dataset.index = index;
    card.innerHTML = `
      <img src="${artist.image}" alt="${artist.name}" class="artist-image">
      <h3>${artist.name}</h3>
      <p>${artist.description}</p>
      <button type="button">View songs</button>
    `;

    card.addEventListener('click', () => setActiveArtist(index));
    artistCardsContainer.appendChild(card);
  });
}

function renderPlaylist() {
  const artist = artists[activeArtistIndex];
  songListElement.innerHTML = '';
  playlistSubtitle.textContent = `Songs by ${artist.name}`;

  artist.songs.forEach((song, index) => {
    const item = document.createElement('li');
    item.className = 'song-item';
    item.dataset.index = index;
    item.innerHTML = `
      <div class="song-details">
        <strong>${song.title}</strong>
        <span>${song.album}</span>
      </div>
      <button type="button">Play</button>
    `;

    item.addEventListener('click', () => loadTrack(index));
    songListElement.appendChild(item);
  });

  updateActiveSongUI();
}

function setActiveArtist(index) {
  activeArtistIndex = index;
  activeSongIndex = 0;
  const artist = artists[index];
  trackTitleElement.textContent = artist.songs[0].title;
  artistNameElement.textContent = artist.name;
  audioPlayer.src = artist.songs[0].audio;
  audioPlayer.load();
  highlightActiveArtist();
  renderPlaylist();
}

function loadTrack(songIndex) {
  activeSongIndex = songIndex;
  const artist = artists[activeArtistIndex];
  const song = artist.songs[songIndex];
  trackTitleElement.textContent = song.title;
  artistNameElement.textContent = artist.name;
  audioPlayer.src = song.audio;
  audioPlayer.load();
  audioPlayer.play().catch(() => {
    console.warn('Autoplay blocked, play manually.');
  });
  updateActiveSongUI();
}

function shuffleTrack() {
  const artist = artists[activeArtistIndex];
  if (!artist || !artist.songs.length) return;
  let randomIndex = activeSongIndex;
  while (artist.songs.length > 1 && randomIndex === activeSongIndex) {
    randomIndex = Math.floor(Math.random() * artist.songs.length);
  }
  loadTrack(randomIndex);
}

function nextTrack() {
  const artist = artists[activeArtistIndex];
  if (!artist || !artist.songs.length) return;
  const nextIndex = (activeSongIndex + 1) % artist.songs.length;
  loadTrack(nextIndex);
}

function highlightActiveArtist() {
  const cards = document.querySelectorAll('.artist-card');
  cards.forEach(card => {
    card.classList.toggle('active', Number(card.dataset.index) === activeArtistIndex);
  });
}

function updateActiveSongUI() {
  const items = document.querySelectorAll('.song-item');
  items.forEach(item => {
    item.classList.toggle('active', Number(item.dataset.index) === activeSongIndex);
  });
}

renderArtists();
setActiveArtist(0);

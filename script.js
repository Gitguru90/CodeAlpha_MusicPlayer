const songs = [
  {
    title: "Song One",
    artist: "Artist One",
    src: "songs/song1.mp3",
    cover: "https://via.placeholder.com/250/ff4c60/ffffff"
  },
  {
    title: "Song Two",
    artist: "Artist Two",
    src: "songs/song2.mp3",
    cover: "https://via.placeholder.com/250/3498db/ffffff"
  },
  {
    title: "Song Three",
    artist: "Artist Three",
    src: "songs/song3.mp3",
    cover: "https://via.placeholder.com/250/2ecc71/ffffff"
  }
];

let currentSong = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progressContainer");

const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

// Load Song
function loadSong(index) {
  const song = songs[index];

  title.innerText = song.title;
  artist.innerText = song.artist;
  audio.src = song.src;
  cover.src = song.cover;

  updatePlaylist();
}

// Play Song
function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.innerText = "⏸";
}

// Pause Song
function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.innerText = "▶";
}

// Play / Pause Toggle
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

function nextSong() {
  currentSong++;

  if (currentSong >= songs.length) {
    currentSong = 0;
  }

  loadSong(currentSong);
  playSong();
}

function prevSong() {
  currentSong--;

  if (currentSong < 0) {
    currentSong = songs.length - 1;
  }

  loadSong(currentSong);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);


audio.addEventListener("timeupdate", (e) => {
  const { duration, currentTime } = e.srcElement;

  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  currentTimeEl.innerText = formatTime(currentTime);

  if (duration) {
    durationEl.innerText = formatTime(duration);
  }
});

progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
});
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}


volume.addEventListener("input", (e) => {
  audio.volume = e.target.value;
});

audio.addEventListener("ended", nextSong);

function updatePlaylist() {
  playlist.innerHTML = "";

  songs.forEach((song, index) => {
    const li = document.createElement("li");

    li.innerText = `${song.title} - ${song.artist}`;

    if (index === currentSong) {
      li.classList.add("active");
    }

    li.addEventListener("click", () => {
      currentSong = index;
      loadSong(currentSong);
      playSong();
    });

    playlist.appendChild(li);
  });
}


loadSong(currentSong);
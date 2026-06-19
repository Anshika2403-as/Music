const songs = [
  {
    title: "Prem ki leela",
    artist: "Shreya Goshal, Javed Ali,Suvarna Tiwari",
    src: "songs/Prem Ki Leela - RaagWorld.mp3",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500",
  },

  {
    title: "Dreamscape",
    artist: "Sound System",
    src: "songs/omarfarukjafree-dreamscape-209170 (1).mp3",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500",
  },

  {
    title: "Sunrise Beats",
    artist: "Sound System",
    src: "songs/song3.mp3",
    cover: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=500",
  },
];

let currentSong = 0;

const audio = new Audio();

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTimeText = document.getElementById("currentTime");

const durationText = document.getElementById("duration");

const songList = document.getElementById("songList");

function loadSong(index) {
  audio.src = songs[index].src;

  cover.src = songs[index].cover;

  title.textContent = songs[index].title;

  artist.textContent = songs[index].artist;

  highlightSong(index);
}

function highlightSong(index) {
  document
    .querySelectorAll("#songList li")
    .forEach((li) => li.classList.remove("active"));

  document.querySelectorAll("#songList li")[index].classList.add("active");
}

songs.forEach((song, index) => {
  const li = document.createElement("li");

  li.textContent = `${song.title} - ${song.artist}`;

  li.addEventListener("click", () => {
    currentSong = index;

    loadSong(index);

    audio.play();

    playBtn.textContent = "⏸";
  });

  songList.appendChild(li);
});

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();

    playBtn.textContent = "⏸";
  } else {
    audio.pause();

    playBtn.textContent = "▶";
  }
});

nextBtn.addEventListener("click", () => {
  currentSong++;

  if (currentSong >= songs.length) currentSong = 0;

  loadSong(currentSong);

  audio.play();

  playBtn.textContent = "⏸";
});

prevBtn.addEventListener("click", () => {
  currentSong--;

  if (currentSong < 0) currentSong = songs.length - 1;

  loadSong(currentSong);

  audio.play();

  playBtn.textContent = "⏸";
});

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;

  currentTimeText.textContent = formatTime(audio.currentTime);

  durationText.textContent = formatTime(audio.duration || 0);
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

function formatTime(time) {
  const min = Math.floor(time / 60);

  let sec = Math.floor(time % 60);

  if (sec < 10) sec = "0" + sec;

  return `${min}:${sec}`;
}

loadSong(0);

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

const songs = [
  { name: "song1.mp3", title: "Song One", artist: "Artist A" },
  { name: "song2.mp3", title: "Song Two", artist: "Artist B" },
  { name: "song3.mp3", title: "Song Three", artist: "Artist C" }
];

let songIndex = 0;
let isPlaying = false;

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.name;
}

function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.textContent = "⏸";
}

function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶";
}

playBtn.onclick = () => isPlaying ? pauseSong() : playSong();

nextBtn.onclick = () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylist();
};

prevBtn.onclick = () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylist();
};

volume.oninput = () => audio.volume = volume.value;

audio.onended = () => nextBtn.onclick();

function renderPlaylist() {
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.title;
    li.onclick = () => {
      songIndex = index;
      loadSong(song);
      playSong();
      updatePlaylist();
    };
    playlistEl.appendChild(li);
  });
}

function updatePlaylist() {
  [...playlistEl.children].forEach((li, i) =>
    li.classList.toggle("active", i === songIndex)
  );
}

loadSong(songs[songIndex]);
renderPlaylist();
updatePlaylist();
audio.volume = 0.5;

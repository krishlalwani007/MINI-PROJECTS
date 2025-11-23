const audio = document.getElementById("audio");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume-slider");
const songTitleEl = document.getElementById("song-title");
const songArtistEl = document.getElementById("song-artist");
const playlistEl = document.getElementById("playlist");
const fileInput = document.getElementById("file-input");

let playlist = [
    {
        title: "Chill Vibes",
        artist: "Sample Artist 1",
        src: "music/song1.mp3"
    },
    {
        title: "Night Drive",
        artist: "Sample Artist 2",
        src: "music/song2.mp3"
    },
    {
        title: "Lo-fi Beats",
        artist: "Sample Artist 3",
        src: "music/song3.mp3"
    }
];

let currentIndex = 0;
let isPlaying = false;

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ":" + (secs < 10 ? "0" + secs : secs);
}

function renderPlaylist() {
    playlistEl.innerHTML = "";
    playlist.forEach((track, index) => {
        const li = document.createElement("li");
        li.classList.add("playlist-item");
        if (index === currentIndex) li.classList.add("active");
        li.dataset.index = index;

        const titleSpan = document.createElement("span");
        titleSpan.classList.add("playlist-title-text");
        titleSpan.textContent = track.title;

        const artistSpan = document.createElement("span");
        artistSpan.classList.add("playlist-artist-text");
        artistSpan.textContent = track.artist;

        li.appendChild(titleSpan);
        li.appendChild(artistSpan);
        playlistEl.appendChild(li);
    });
}

function loadSong(index) {
    const track = playlist[index];
    if (!track) return;
    currentIndex = index;
    audio.src = track.src;
    songTitleEl.textContent = track.title;
    songArtistEl.textContent = track.artist;
    renderPlaylist();
}

function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
}

function togglePlay() {
    if (!audio.src) {
        loadSong(currentIndex);
    }
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function nextSong() {
    currentIndex = (currentIndex + 1) % playlist.length;
    loadSong(currentIndex);
    playSong();
}

function prevSong() {
    currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    loadSong(currentIndex);
    playSong();
}

function handleTimeUpdate() {
    if (!audio.duration) return;
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progressPercent;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
}

function handleProgressChange() {
    if (!audio.duration) return;
    const seekTime = (progressBar.value / 100) * audio.duration;
    audio.currentTime = seekTime;
}

function handleVolumeChange() {
    audio.volume = volumeSlider.value;
}

function handlePlaylistClick(e) {
    const item = e.target.closest(".playlist-item");
    if (!item) return;
    const index = parseInt(item.dataset.index, 10);
    if (isNaN(index)) return;
    loadSong(index);
    playSong();
}

function handleFilesAdded(e) {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        const url = URL.createObjectURL(file);
        const name = file.name.replace(/\.[^/.]+$/, "");
        playlist.push({
            title: name,
            artist: "Local File",
            src: url
        });
    });
    renderPlaylist();
}

playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);
audio.addEventListener("timeupdate", handleTimeUpdate);
audio.addEventListener("ended", nextSong);
progressBar.addEventListener("input", handleProgressChange);
volumeSlider.addEventListener("input", handleVolumeChange);
playlistEl.addEventListener("click", handlePlaylistClick);
fileInput.addEventListener("change", handleFilesAdded);

audio.volume = 0.8;
loadSong(currentIndex);
renderPlaylist();

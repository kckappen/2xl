const stories = {
    jurassic: {
        title: "Jurassic Park: Chaos in Jurassic Park",
        tracks: [
            "https://archive.org/download/track2_201909/Track%201.mp3",
            "https://archive.org/download/track2_201909/Track%202.mp3",
            "https://archive.org/download/track2_201909/Track%203.mp3",
            "https://archive.org/download/track2_201909/Track%204.mp3"
        ]
    },
    batmanCarnival: {
        title: "Batman: Carnival of Crime",
        tracks: [
            "audio/batmanCarnival/track1.mp3",
            "audio/batmanCarnival/track2.mp3",
            "audio/batmanCarnival/track3.mp3",
            "audio/batmanCarnival/track4.mp3"
        ]
    },
    talesCryptkeeper: {
        title: "Tales from the Cryptkeeper: If Wishes Were Hornets",
        tracks: [
            "https://archive.org/download/talesfromthecryptifwisheswerehornets/Track%201.mp3",
            "https://archive.org/download/talesfromthecryptifwisheswerehornets/Track%202.mp3",
            "https://archive.org/download/talesfromthecryptifwisheswerehornets/Track%203.mp3",
            "https://archive.org/download/talesfromthecryptifwisheswerehornets/Track%204.mp3"
        ]
    },
    batmanSizzling: {
        title: "Batman: The Sizzling Scheme",
        tracks: [
            "https://archive.org/download/Batman_The_Sizzling_Scheme/Track%201.mp3",
            "https://archive.org/download/Batman_The_Sizzling_Scheme/Track%202.mp3",
            "https://archive.org/download/Batman_The_Sizzling_Scheme/Track%203.mp3",
            "https://archive.org/download/Batman_The_Sizzling_Scheme/Track%204.mp3"
        ]
    }
};

const tracks = [
    document.getElementById("track1"),
    document.getElementById("track2"),
    document.getElementById("track3"),
    document.getElementById("track4")
];
const choiceButtons = document.querySelectorAll(".button-container button");
const playPauseButton = document.querySelector("button.play-pause");
const timeDisplay = document.getElementById("timeDisplay");

let currentTimestamp = 0;
let currentTrackIndex = 0;

function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) return "0:00";
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = String(total % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}

// Highlight the answer button for the branch that is currently selected.
function setActiveChoice(index) {
    choiceButtons.forEach((button, i) => {
        button.classList.toggle("active", i === index);
    });
}

function changeStory() {
    const selectedStory = document.getElementById("storySelector").value;
    const story = stories[selectedStory];

    document.getElementById("storyTitle").innerText = story.title;

    for (let i = 0; i < tracks.length; i++) {
        tracks[i].src = story.tracks[i];
    }

    stopTracks();
    setActiveChoice(-1);
}

function playTrack(trackIndex) {
    const previous = tracks[currentTrackIndex];
    previous.pause();
    currentTimestamp = previous.currentTime;

    currentTrackIndex = trackIndex;
    const next = tracks[currentTrackIndex];
    next.currentTime = currentTimestamp;
    setActiveChoice(currentTrackIndex);
    next.play().catch(err => console.error("Playback failed:", err));
}

function togglePlayPause() {
    const track = tracks[currentTrackIndex];
    if (track.paused) {
        track.play().catch(err => console.error("Playback failed:", err));
    } else {
        track.pause();
    }
}

// Keep the play/pause button's label and state in sync with the current track.
function syncPlayPauseButton() {
    const playing = !tracks[currentTrackIndex].paused;
    playPauseButton.classList.toggle("pause", playing);
    playPauseButton.textContent = playing ? "❚❚ Pause" : "▶ Play";
}

for (const track of tracks) {
    for (const eventName of ["play", "pause", "ended"]) {
        track.addEventListener(eventName, syncPlayPauseButton);
    }
}

function stopTracks() {
    for (const track of tracks) {
        track.pause();
        track.currentTime = 0;
    }
    currentTimestamp = 0;
    syncPlayPauseButton();
}

function adjustVolume() {
    const volume = document.getElementById("volumeControl").value;
    for (const track of tracks) {
        track.volume = volume;
    }
}

const timeControl = document.getElementById("timeControl");
let isScrubbing = false;

// While the listener is dragging the slider, show where it would land
// and leave the slider alone so the 100 ms updater doesn't fight the drag.
function previewScrub() {
    const track = tracks[currentTrackIndex];
    if (!isFinite(track.duration) || track.duration <= 0) return;
    const previewTime = (timeControl.value / 100) * track.duration;
    timeDisplay.textContent = `${formatTime(previewTime)} / ${formatTime(track.duration)}`;
}

function seekTrack() {
    isScrubbing = false;
    const track = tracks[currentTrackIndex];
    if (!isFinite(track.duration) || track.duration <= 0) return; // metadata not loaded yet

    track.currentTime = (timeControl.value / 100) * track.duration;
    currentTimestamp = track.currentTime;
}

timeControl.addEventListener("pointerdown", () => { isScrubbing = true; });
timeControl.addEventListener("input", previewScrub);
timeControl.addEventListener("keydown", () => { isScrubbing = true; });
timeControl.addEventListener("keyup", () => { isScrubbing = false; });

function updateProgressSlider() {
    if (isScrubbing) return;

    const track = tracks[currentTrackIndex];
    const hasDuration = isFinite(track.duration) && track.duration > 0;

    timeControl.value = hasDuration
        ? (track.currentTime / track.duration) * 100
        : 0;
    timeDisplay.textContent = `${formatTime(track.currentTime)} / ${formatTime(track.duration)}`;
}

setInterval(updateProgressSlider, 100);

// Load the default story on startup so the buttons work without touching the dropdown.
document.addEventListener("DOMContentLoaded", () => {
    changeStory();
    syncPlayPauseButton();
});

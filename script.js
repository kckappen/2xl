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
            "https://archive.org/download/BatmanCarnivalOfCrimeTrack1/Track1.mp3",
            "https://archive.org/download/BatmanCarnivalOfCrimeTrack1/Track2.mp3",
            "https://archive.org/download/BatmanCarnivalOfCrimeTrack1/Track3.mp3",
            "https://archive.org/download/BatmanCarnivalOfCrimeTrack1/Track4.mp3"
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
const playPauseButton = document.querySelector("button.play-pause");

let currentTimestamp = 0;
let currentTrackIndex = 0;

function changeStory() {
    const selectedStory = document.getElementById("storySelector").value;
    const story = stories[selectedStory];

    document.getElementById("storyTitle").innerText = story.title;

    for (let i = 0; i < tracks.length; i++) {
        tracks[i].src = story.tracks[i];
    }

    stopTracks();
}

function playTrack(trackIndex) {
    const previous = tracks[currentTrackIndex];
    previous.pause();
    currentTimestamp = previous.currentTime;

    currentTrackIndex = trackIndex;
    const next = tracks[currentTrackIndex];
    next.currentTime = currentTimestamp;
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

// Keep the play/pause button's icon in sync with the current track's real state.
function syncPlayPauseButton() {
    playPauseButton.classList.toggle("pause", !tracks[currentTrackIndex].paused);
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
}

function adjustVolume() {
    const volume = document.getElementById("volumeControl").value;
    for (const track of tracks) {
        track.volume = volume;
    }
}

function seekTrack() {
    const track = tracks[currentTrackIndex];
    const progress = document.getElementById("timeControl").value;
    if (!isFinite(track.duration)) return; // metadata not loaded yet

    track.currentTime = (progress / 100) * track.duration;
    currentTimestamp = track.currentTime;
}

function updateProgressSlider() {
    const track = tracks[currentTrackIndex];
    if (!isFinite(track.duration) || track.duration === 0) return; // nothing loaded yet

    document.getElementById("timeControl").value = (track.currentTime / track.duration) * 100;
}

setInterval(updateProgressSlider, 100);

// Load the default story on startup so the buttons work without touching the dropdown.
document.addEventListener("DOMContentLoaded", changeStory);

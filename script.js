const song = document.getElementById("birthdaySong");
const welcome = document.getElementById("welcome");
const openButton = document.getElementById("openButton");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");

function updateMusicButton() {
  musicButton.textContent = song.paused ? "▶ Play Music" : "Ⅱ Pause Music";
}

async function playSong() {
  try {
    song.muted = false;
    await song.play();
    musicStatus.textContent = "Your birthday song is playing 🎵";
    updateMusicButton();
  } catch (error) {
    musicStatus.textContent = "Music did not start. Please press Play on the audio player below.";
    musicButton.textContent = "▶ Play Music";
  }
}

openButton.addEventListener("click", async () => {
  welcome.style.display = "none";
  await playSong();
  celebrate();
});

musicButton.addEventListener("click", async () => {
  if (song.paused) {
    await playSong();
  } else {
    song.pause();
    musicStatus.textContent = "Music paused.";
    updateMusicButton();
  }
});

song.addEventListener("play", () => {
  musicStatus.textContent = "Your birthday song is playing 🎵";
  updateMusicButton();
});
song.addEventListener("pause", updateMusicButton);
song.addEventListener("error", () => {
  musicStatus.textContent = "Audio file could not be loaded. Keep birthday-song.mp3 beside index.html.";
});

document.getElementById("wishButton").addEventListener("click", () => {
  document.getElementById("wishMessage").textContent = "May all your wishes come true, Sudha! 💗";
  celebrate();
});
document.getElementById("celebrateButton").addEventListener("click", celebrate);

function celebrate() {
  const symbols = ["💗", "✨", "🎉", "🌸", "🎈", "💕"];
  for (let i = 0; i < 40; i++) {
    const el = document.createElement("span");
    el.className = "confetti";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (16 + Math.random() * 18) + "px";
    el.style.animationDuration = (2 + Math.random() * 3) + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }
}


// Pause the birthday song while any memory video is playing.
// Resume it when all videos have been paused or have finished.
const memoryVideos = Array.from(document.querySelectorAll(".video-card video"));
let resumeSongAfterVideo = false;

memoryVideos.forEach((video) => {
  video.addEventListener("play", () => {
    if (!song.paused) {
      resumeSongAfterVideo = true;
      song.pause();
      musicStatus.textContent = "Video playing — birthday song paused 🎬";
      updateMusicButton();
    }
  });

  const resumeBirthdaySongIfReady = async () => {
    const anotherVideoPlaying = memoryVideos.some((item) => !item.paused && !item.ended);
    if (!anotherVideoPlaying && resumeSongAfterVideo) {
      resumeSongAfterVideo = false;
      try {
        await song.play();
        musicStatus.textContent = "Birthday song is playing again 🎵";
      } catch (error) {
        musicStatus.textContent = "Video finished. Press Play Music if the song does not restart.";
      }
      updateMusicButton();
    }
  };

  video.addEventListener("pause", resumeBirthdaySongIfReady);
  video.addEventListener("ended", resumeBirthdaySongIfReady);
});

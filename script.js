
/* =====================================
   BIRTHDAY WEBSITE - JAVASCRIPT
===================================== */

// Get HTML Elements

const song = document.getElementById("birthdaySong");

const welcome = document.getElementById("welcome");

const openButton = document.getElementById("openButton");

const musicButton = document.getElementById("musicButton");

const musicStatus = document.getElementById("musicStatus");


// =====================================
// MUSIC BUTTON UPDATE
// =====================================

function updateMusicButton() {

    musicButton.textContent = song.paused
        ? "▶ Play Music"
        : "Ⅱ Pause Music";

}


// =====================================
// PLAY BIRTHDAY SONG
// =====================================

async function playSong() {

    try {

        song.muted = false;

        await song.play();

        musicStatus.textContent =
            "Your birthday song is playing 🎵";

        updateMusicButton();

    } catch (error) {

        musicStatus.textContent =
            "Music did not start. Please press Play on the audio player below.";

        musicButton.textContent = "▶ Play Music";

    }

}


// =====================================
// OPEN WELCOME SCREEN
// =====================================

openButton.addEventListener("click", async () => {

    welcome.style.display = "none";

    await playSong();

    celebrate();

});


// =====================================
// MUSIC PLAY / PAUSE BUTTON
// =====================================

musicButton.addEventListener("click", async () => {

    if (song.paused) {

        await playSong();

    } else {

        song.pause();

        musicStatus.textContent = "Music paused.";

        updateMusicButton();

    }

});


// =====================================
// MUSIC EVENTS
// =====================================

song.addEventListener("play", () => {

    musicStatus.textContent =
        "Your birthday song is playing 🎵";

    updateMusicButton();

});

song.addEventListener("pause", () => {

    updateMusicButton();

});

song.addEventListener("error", () => {

    musicStatus.textContent =
        "Audio file could not be loaded. Keep birthday-song.mp3 beside index.html.";

});


// =====================================
// WISH BUTTON
// =====================================

document.getElementById("wishButton").addEventListener("click", () => {

    document.getElementById("wishMessage").textContent =
        "May all your wishes come true, Sudha! 💗";

    celebrate();

});


// =====================================
// CELEBRATION BUTTON
// =====================================

document.getElementById("celebrateButton").addEventListener("click", celebrate);


// =====================================
// CELEBRATION EFFECT
// =====================================

function celebrate() {

    const symbols = ["💗", "✨", "🎉", "🌸", "🎈", "💕"];

    for (let i = 0; i < 40; i++) {

        const el = document.createElement("span");

        el.className = "confetti";

        el.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        el.style.left = Math.random() * 100 + "vw";

        el.style.fontSize =
            (16 + Math.random() * 18) + "px";

        el.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        document.body.appendChild(el);

        setTimeout(() => el.remove(), 5000);

    }

}


// =====================================
// VIDEO CONTROL SYSTEM
// ONLY ONE VIDEO PLAYS AT A TIME
// =====================================

const memoryVideos = Array.from(
    document.querySelectorAll(".video-card video")
);


// Remember whether music was playing before video
let resumeSongAfterVideo = false;


// Add events to all videos

memoryVideos.forEach((video) => {


    // =================================
    // WHEN A VIDEO STARTS
    // =================================

    video.addEventListener("play", () => {


        // Stop all other videos

        memoryVideos.forEach((otherVideo) => {

            if (otherVideo !== video) {

                otherVideo.pause();

            }

        });


        // Pause birthday song

        if (!song.paused) {

            resumeSongAfterVideo = true;

            song.pause();

        }


        musicStatus.textContent =
            "Video playing — birthday song paused 🎬";

        updateMusicButton();

    });



    // =================================
    // WHEN VIDEO PAUSES OR ENDS
    // =================================

    const handleVideoStop = async () => {


        // Check whether another video is playing

        const anotherVideoPlaying = memoryVideos.some(
            (item) => !item.paused && !item.ended
        );


        // Resume song only when all videos stop

        if (!anotherVideoPlaying && resumeSongAfterVideo) {

            resumeSongAfterVideo = false;


            try {

                await song.play();

                musicStatus.textContent =
                    "Birthday song is playing again 🎵";

            } catch (error) {

                musicStatus.textContent =
                    "Video stopped. Press Play Music if the song does not restart.";

            }

            updateMusicButton();

        }

    };


    // Pause event

    video.addEventListener("pause", handleVideoStop);


    // Video ended event

    video.addEventListener("ended", handleVideoStop);


});

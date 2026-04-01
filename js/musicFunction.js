document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");

  function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  }

  slides.forEach((slide, i) => {
    const audio = slide.querySelector("audio");
    const playBtn = slide.querySelector(".play");
    const progress = slide.querySelector(".progress");
    const preview = slide.querySelector(".progress-preview");
    const container = slide.querySelector(".progress-container");
    const currentTimeEl = slide.querySelector(".current-time");
    const durationEl = slide.querySelector(".duration");

    audio.addEventListener("loadedmetadata", () => {
      durationEl.textContent = formatTime(audio.duration);
    });

    // Update current time alongside the progress bar
    audio.addEventListener("timeupdate", () => {
      if (!audio.duration) return;
      const percent = (audio.currentTime / audio.duration) * 100;
      progress.style.width = percent + "%";
      currentTimeEl.textContent = formatTime(audio.currentTime);
    });
    // PLAY / PAUSE
    playBtn.addEventListener("click", () => {
      // Stop all other audios
      slides.forEach((s, j) => {
        if (i !== j) {
          const otherAudio = s.querySelector("audio");
          const otherBtn = s.querySelector(".play");
          otherAudio.pause();
          otherAudio.currentTime = 0;
          otherBtn.textContent = "▶";
        }
      });

      // Toggle current
      if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
      } else {
        audio.pause();
        playBtn.textContent = "▶";
      }
    });

    // UPDATE PROGRESS
    audio.addEventListener("timeupdate", () => {
      if (!audio.duration) return;
      const percent = (audio.currentTime / audio.duration) * 100;
      progress.style.width = percent + "%";
    });

    // RESET WHEN ENDED
    audio.addEventListener("ended", () => {
      progress.style.width = "0%";
      playBtn.textContent = "▶";
    });

    // HOVER PREVIEW
    if (preview) {
      container.addEventListener("mousemove", (e) => {
        const rect = container.getBoundingClientRect();
        const percent = ((e.clientX - rect.left) / rect.width) * 100;
        preview.style.width = percent + "%";
      });

      container.addEventListener("mouseleave", () => {
        preview.style.width = "0%";
      });
    }

    // CLICK TO SEEK
    container.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = container.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      audio.currentTime = percent * audio.duration;
    });
  });
});

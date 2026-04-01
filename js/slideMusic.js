document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel-track");
  const slideEls = document.querySelectorAll(".slide");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");
  const songTitle = document.getElementById("title");
  const artist = document.getElementById("artist");
  const desc = document.getElementById("desc");
  let index = 0;

  const songs = [
    {
      title: "Different Lives",
      artist: "By: Fly By Midnight & Rachel Grael",
      desc: "I like this music, mainly on how it sounds, also the message off this song has much more meaning. It signifies on how one has many different personas (lives). It often signifies leaving behind a former self, embracing change, or juggling conflicting personas.",
    },
    {
      title: "Here Again",
      artist: "By: Elevation Worship",
      desc: "I love this music because, it just give me a time for peace, just a time to worship the one and only God, that even though life is tough, there is still a being that can help me",
    },
    {
      title: "Something Comforting",
      artist: "By: Porter Robinson",
      desc: "I mostly like this music also for its stunning melody, and I was always drawn to a electronic and techno music, but this is different, it combines a soft melody and a EDM making it spectacular",
    },
  ];

  function updateDesc() {
    songTitle.innerHTML = songs[index].title;
    artist.innerHTML = songs[index].artist;
    desc.innerHTML = songs[index].desc;
  }

  function updateCarousel() {
    // Use the carousel container width instead of slide[0].clientWidth
    const slideWidth = track.parentElement.clientWidth;
    track.style.transform = `translateX(-${index * slideWidth}px)`;
  }

  nextBtn.addEventListener("click", () => {
    index = index < slideEls.length - 1 ? index + 1 : 0;
    updateDesc();
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    index = index > 0 ? index - 1 : slideEls.length - 1;
    updateDesc();
    updateCarousel();
  });
});
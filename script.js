const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu",
  );
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

<<<<<<< HEAD
const videoGrid = document.querySelector("#video-grid");
const mainPlayer = document.querySelector("#main-video-player");

async function fetchPlayListVideos() {
  try {
    const response = await fetch("/.netlify/functions/youtube-playlist");
    const videos = await response.json();

    if (!response.ok) {
      throw new Error(videos.error || "Request failed");
=======
const API_KEY = "AIzaSyCWyl0iCJT_NIjt717v_KSFfVj61NEwUzE";

const PLAYLIST_ID = "PLzW8JHO6WOY3cpdz6edXgnsMWTg360xfe";

const videoGrid = document.querySelector("#video-grid");
const mainPlayer = document.querySelector("#main-video-player");

async function fetchPlaylistVideos() {
  const url = new URL("https://www.googleapis.com/youtube/v3/playlistItems");

  url.search = new URLSearchParams({
    part: "snippet",
    maxResults: "50",
    playlistId: PLAYLIST_ID,
    key: API_KEY,
  });

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Request failed");
>>>>>>> origin/main
    }

    videoGrid.innerHTML = "";

<<<<<<< HEAD
    videos.forEach((item) => {
=======
    data.items.forEach((item) => {
>>>>>>> origin/main
      const video = item.snippet;
      const videoId = video.resourceId.videoId;
      const thumbnail = video.thumbnails.medium.url;

      const card = document.createElement("button");
      card.classList.add("video-card");

      const image = document.createElement("img");
      image.src = thumbnail;
      image.alt = video.title;

      const title = document.createElement("span");
      title.textContent = video.title;

      card.append(image, title);

      card.addEventListener("click", () => {
<<<<<<< HEAD
        mainPlayer.src = `https://www:youtube.com/embed/${videoId}?list=PLSUEqZ8zbU2Y`;
        mainPlayer.title = video.title;
      });
=======
        mainPlayer.src = `https://www.youtube.com/embed/${videoId}?list=${PLAYLIST_ID}`;

        mainPlayer.title = video.title;
      });

>>>>>>> origin/main
      videoGrid.appendChild(card);
    });
  } catch (error) {
    videoGrid.textContent = `Unable to load videos: ${error.message}`;
  }
}

<<<<<<< HEAD
fetchPlayListVideos();

const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
=======
fetchPlaylistVideos();
>>>>>>> origin/main

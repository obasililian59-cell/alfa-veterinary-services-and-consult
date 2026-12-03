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

const videoGrid = document.querySelector("#video-grid");
const mainPlayer = document.querySelector("#main-video-player");

async function fetchPlayListVideos() {
  try {
    const response = await fetch("/.netlify/functions/youtube-playlist");
    const videos = await response.json();

    if (!response.ok) {
      throw new Error(videos.error || "Request failed");
    }

    videoGrid.innerHTML = "";

    videos.forEach((item) => {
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
        mainPlayer.src = `https://www:youtube.com/embed/${videoId}?list=PLSUEqZ8zbU2Y`;
        mainPlayer.title = video.title;
      });
      videoGrid.appendChild(card);
    });
  } catch (error) {
    videoGrid.textContent = `Unable to load videos: ${error.message}`;
  }
}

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

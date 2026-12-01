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
    }

    videoGrid.innerHTML = "";

    data.items.forEach((item) => {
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
        mainPlayer.src = `https://www.youtube.com/embed/${videoId}?list=${PLAYLIST_ID}`;

        mainPlayer.title = video.title;
      });

      videoGrid.appendChild(card);
    });
  } catch (error) {
    videoGrid.textContent = `Unable to load videos: ${error.message}`;
  }
}

fetchPlaylistVideos();
 URL("https://www.googleapis.com/youtube/v3/playlistItems");

  url.search = new URLSearchParams({
    part: "snippet",
    maxResults: "50",
    playlistId: PLAYLIST_ID,
    key: API_KEY,
  });

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`YouTube API error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data.items);
  } catch (error) {
    console.error("Unable to fetch playlist:", error);
  }
}

fetchPlaylistVideos();


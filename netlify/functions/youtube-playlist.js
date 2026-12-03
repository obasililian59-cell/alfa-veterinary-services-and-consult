exports.handler = async () => {
  const API_KEY = process.env.YOUTUBE_API_KEY;
  const PLAYLIST_ID = "PLSUEqZ8zbU2Y";

  if (!API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "YouTube  API key  is not configured.",
      }),
    };
  }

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
      return {
        statusCode: response.status,
        body: JSON.stringify({
          error: data.error?.message || "YouYube request failed.",
        }),
      };
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data.items),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Unable to retrieve Youtube videos.",
      }),
    };
  }
};

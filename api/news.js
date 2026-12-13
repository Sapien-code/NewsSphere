
export default async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  const apiKey = process.env.GNEWS_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "News API key is not configured on the server.",
    });
  }

  // Only allow known news sections
  const allowedSections = [
    "india",
    "world",
    "technology",
    "business",
    "sports",
    "entertainment",
  ];

  const section = req.query.section || "india";

  if (!allowedSections.includes(section)) {
    return res.status(400).json({
      error: "Invalid news section.",
    });
  }

  const params = new URLSearchParams({
    lang: "en",
    max: "10",
    apikey: apiKey,
  });

  if (section === "india") {
    params.set("country", "in");
    params.set("category", "general");
  } else if (section === "world") {
    params.set("category", "world");
  } else {
    params.set("country", "in");
    params.set("category", section);
  }

  const apiUrl =
    `https://gnews.io/api/v4/top-headlines?${params}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: "GNews could not provide the requested news.",
      });
    }

    // Cache responses to avoid wasting API requests
    res.setHeader(
      "Cache-Control",
      "s-maxage=300, stale-while-revalidate=600"
    );

    return res.status(200).json(data);

  } catch (error) {
    console.error("News API error:", error);

    return res.status(500).json({
      error: "Unable to fetch news right now.",
    });
  }
}

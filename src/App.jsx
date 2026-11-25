
import { useState } from "react";
import "./App.css";

const articles = [
  {
    category: "INDIA",
    title: "India's changing landscape: The stories shaping the nation",
    description:
      "A closer look at the developments, ideas and decisions shaping India's future.",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=900",
    time: "Top Story",
  },
  {
    category: "WORLD",
    title: "A world in transition: The latest global developments",
    description:
      "Explore the major international events and their impact around the world.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=900",
    time: "World Report",
  },
  {
    category: "TECHNOLOGY",
    title: "Artificial intelligence is changing the way we live and work",
    description:
      "Discover the technologies and innovations transforming everyday life.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
    time: "Technology",
  },
  {
    category: "BUSINESS",
    title: "Understanding the changing global economy",
    description:
      "A look at markets, businesses and the economic trends to watch.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900",
    time: "Business",
  },
  {
    category: "SPORTS",
    title: "The moments and performances making sporting headlines",
    description:
      "Follow the latest conversations and stories from the world of sport.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900",
    time: "Sports",
  },
  {
    category: "ENTERTAINMENT",
    title: "What's making waves in entertainment and culture?",
    description:
      "The latest stories from film, music and popular culture.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900",
    time: "Culture",
  },
];

const categories = [
  "All",
  "India",
  "World",
  "Technology",
  "Business",
  "Sports",
  "Entertainment",
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [saved, setSaved] = useState([]);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" ||
      article.category.toLowerCase() === activeCategory.toLowerCase();

    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const toggleSaved = (title) => {
    setSaved((previous) =>
      previous.includes(title)
        ? previous.filter((item) => item !== title)
        : [...previous, title]
    );
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">N</span>
          <span>NEWS<span className="brand-light">SPHERE</span></span>
        </div>

        <div className="top-actions">
          <input
            className="search"
            placeholder="Search stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="theme-button" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </header>

      <div className="date-strip">
        <span>THE DAILY NEWS DESK</span>
        <span>INDIA & THE WORLD</span>
        <span>INDEPENDENT. INFORMATIVE. INSTANT.</span>
      </div>

      <nav className="navigation">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "nav-link active" : "nav-link"}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">YOUR WORLD. YOUR NEWS. ONE PLACE.</p>
            <h1>Stories that<br />matter today.</h1>
            <p className="welcome-text">
              Stay informed with the latest stories from India
              and around the world.
            </p>
          </div>
          <div className="welcome-mark">NS.</div>
        </section>

        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EDITOR'S SELECTION</p>
            <h2>Top Stories</h2>
          </div>
          <span className="section-note">A WORLD OF INFORMATION</span>
        </div>

        {filteredArticles.length > 0 ? (
          <section className="article-grid">
            {filteredArticles.map((article, index) => (
              <article className={index === 0 && activeCategory === "All" && !search ? "article-card featured" : "article-card"} key={article.title}>
                <div className="image-wrap">
                  <img src={article.image} alt={article.category} />
                  <span className="category-tag">{article.category}</span>
                </div>
                <div className="article-content">
                  <p className="article-time">{article.time}</p>
                  <h3>{article.title}</h3>
                  <p className="article-description">{article.description}</p>
                  <div className="article-footer">
                    <span>NEWSSPHERE EDITORIAL</span>
                    <button
                      className="save-button"
                      onClick={() => toggleSaved(article.title)}
                    >
                      {saved.includes(article.title) ? "♥ Saved" : "♡ Save"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <h3>No stories found</h3>
            <p>Try another search or category.</p>
            <button onClick={() => { setSearch(""); setActiveCategory("All"); }}>
              Clear filters
            </button>
          </div>
        )}

        <section className="newsletter">
          <p className="eyebrow">THE DAILY BRIEFING</p>
          <h2>Stay curious. Stay informed.</h2>
          <p>One destination for the stories that shape our world.</p>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">NEWS<span className="brand-light">SPHERE</span></div>
        <p>Bringing the world closer, one story at a time.</p>
        <p className="copyright">© 2026 NewsSphere · College Project</p>
      </footer>
    </div>
  );
}

export default App;

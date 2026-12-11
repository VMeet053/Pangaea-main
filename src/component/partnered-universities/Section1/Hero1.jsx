import "./Hero1.css";

export default function Hero1({ content }) {
  const defaultImage = "/assets/Img/university-campus-3d.webp";
  const legacyImages = ["/assets/Img/university-uni.png", "/assets/Img/university-campus-3d.png"];
  const heroImage = legacyImages.includes(content.heroImage) ? defaultImage : content.heroImage;
  const isDefaultHero = heroImage === defaultImage;
  return (
    <header className="university-hero">
      <div className="university-hero-copy">
        <h1>{content.title || content.heroTitle}</h1>
        {content.heroTitle && content.title && content.heroTitle !== content.title && <p className="university-hero-lead">{content.heroTitle.replace(/^Pangaea represents over 200\+ Universities across 6 Countries$/, "Explore 200+ universities across six study destinations.")}</p>}
        <p>{content.heroDescription}</p>
        <a href="#university-directory-results">Browse universities</a>
      </div>
      {heroImage && (
        <div className="university-hero-image">
          <img
            src={heroImage} alt="" fetchPriority="high" decoding="async"
            width={isDefaultHero ? 1280 : undefined} height={isDefaultHero ? 853 : undefined}
          />
        </div>
      )}
    </header>
  );
}


import Movie from './Movies.jsx'
import Contact from './Contact.jsx'

export default function Home() {
  return (
    <div>
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Unlimited Movies, TV Shows & More</h1>
          <p>Rent or Buy your favorite movies starting from just $2.99</p>
          <a href="#movies" className="btn">Browse Movies</a>
        </div>
      </section>

      <Movie />
      <About />
      <Contact />
    </div>
  );
}





export function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <h2>About MovieStore</h2>
        <p>
          At <strong>MovieStore</strong>, we bring the magic of cinema right to your fingertips.
          Whether you're looking for the latest Hollywood blockbusters or timeless classics,
          our collection is curated for true movie lovers.
        </p>
        <p style={{ marginTop: "20px" }}>
          Experience <strong>4K streaming</strong>, offline downloads, and an ad-free environment.
          Join millions of fans and start your cinematic journey today.
        </p>
      </div>
    </section>
  );
}

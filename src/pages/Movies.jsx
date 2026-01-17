import { useLoaderData } from "react-router-dom";
import {Card} from './UI/Card.jsx';

export default function Movie() {
  const movieData = useLoaderData();

  // Console log check karne ke liye
  console.log(movieData);

  return (
    <section id="movies" className="movies-section">
      <h2 className="section-title">Featured Movies</h2>
      <ul className="container grid grid-four--cols">
        {/* Optional chaining (?.) use karein */}
        {movieData?.Search?.map((CurMov) => {
          return <Card key={CurMov.imdbID} CurMov={CurMov} />;
        })}
      </ul>
    </section>
  );
}

import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  const movies = 
  [
    { title: 'Inception', genre: 'Fantascienza' },
    { title: 'Il Padrino', genre: 'Thriller' },
    { title: 'Titanic', genre: 'Romantico' },
    { title: 'Batman', genre: 'Azione' },
    { title: 'Interstellar', genre: 'Fantascienza' },
    { title: 'Pulp Fiction', genre: 'Thriller' },
  ];

  const [genre, setGenre] = useState("");
  const [filteredMovies, setFilteredMovies] = useState(movies);

  let indexMovie = 0;
  let indexGenre = 0; //Just in case I decide to make the genres dynamic

  useEffect(() => {
    if(genre === "")
    {
      setFilteredMovies(movies);
    }
    else
    {
      setFilteredMovies(movies.filter(movie => movie.genre === genre));
    }
  }, [genre]);

  

  return (
    <>
      <div>
        <select
          value={genre}
          onChange={(event) => setGenre(event.target.value)}>
            <option value=""></option>
            <option value="Fantascienza">Fantascienza</option>
            <option value="Thriller">Thriller</option>
            <option value="Romantico">Romantico</option>
            <option value="Azione">Azione</option>
        </select>
      </div>
      <br />
      {filteredMovies.map((movie) => (
        <li key={indexMovie++}>
          <p>{movie.title}</p>
        </li>
      ))}
    </>
  )
}

export default App

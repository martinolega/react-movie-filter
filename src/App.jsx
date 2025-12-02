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

  const genreList = [];

  genreList.push("");

  for(let i = 0, found = false; i < movies.length; i++)
  {
    for(let j = 0; j < i; j++)
    {
      if(movies[j].genre === movies[i].genre)
      {
        found = true;
      }
    }

    if(found === false && movies[i].genre != "")
    {
      genreList.push(movies[i].genre);
      indexGenre++;
    }
  }

  console.log(genreList);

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
            {genreList.map((genre) => (
              <option value={genre} key={indexGenre++}>{genre}</option>
            ))}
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

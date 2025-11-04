const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8, poster: "https://image.tmdb.org/t/p/w200/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg" },
  { title: "The Dark Knight", genre: "Action", rating: 9.0, poster: "https://image.tmdb.org/t/p/w200/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6, poster: "https://image.tmdb.org/t/p/w200/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
  { title: "The Hangover", genre: "Comedy", rating: 7.7, poster: "https://image.tmdb.org/t/p/w200/uluhlXubGu1VxU63X9VHCLWDAYP.jpg" },
  { title: "Titanic", genre: "Romance", rating: 7.9, poster: "https://image.tmdb.org/t/p/w200/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" }
];

function displayMovies(movieArray) {
  const movieList = document.getElementById('movieList');
  movieList.innerHTML = '';
  if (movieArray.length === 0) {
    movieList.innerHTML = '<p>No movies found.</p>';
    return;
  }
  movieArray.forEach(movie => {
    const card = `
      <div class="movie-card">
        <img src="${movie.poster}" alt="${movie.title}">
        <h3>${movie.title}</h3>
        <p>Genre: ${movie.genre}</p>
        <p>Rating: ⭐ ${movie.rating}</p>
      </div>
    `;
    movieList.innerHTML += card;
  });
}

function recommendMovies() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const genre = document.getElementById('genreSelect').value;
  
  let filtered = movies.filter(movie => 
    (genre === 'all' || movie.genre === genre) &&
    movie.title.toLowerCase().includes(search)
  );
  
  displayMovies(filtered);
}

window.onload = () => displayMovies(movies);

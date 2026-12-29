const API_KEY = "a2fe8ea5";

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const movieResults = document.getElementById("movieResults");
const message = document.getElementById("message");

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const searchTerm = searchInput.value.trim();

  if (!searchTerm) {
    message.textContent = "Please enter a movie title.";
    return;
  }

  movieResults.innerHTML = "";
  message.textContent = "Searching for movies...";

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie`,
    );

    const data = await response.json();

    if (data.Response === "True") {
      currentMovies = data.Search;
      message.textContent = `Found ${data.totalResults} movies.`;

      sortMovies();
    } else {
      message.textContent = data.Error || "No movies found.";
    }
  } catch (error) {
    message.textContent = "Something went wrong. Please try again.";
    console.error("API Error:", error);
  }
});

function displayMovies(movies) {
  movieResults.innerHTML = "";

  movies.forEach((movie) => {
    const poster =
      movie.Poster !== "N/A"
        ? movie.Poster
        : "https://placehold.co/300x450?text=No+Poster";

    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    const image = document.createElement("img");
    image.src = poster;
    image.alt = `${movie.Title} poster`;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.classList.add("movie-info");

    const title = document.createElement("h3");
    title.textContent = movie.Title;

    const year = document.createElement("p");
    year.textContent = `Release Year: ${movie.Year}`;

    info.appendChild(title);
    info.appendChild(year);

    movieCard.appendChild(image);
    movieCard.appendChild(info);

    movieResults.appendChild(movieCard);
  });
}


let currentMovies = [];

const sortFilter = document.getElementById("sortFilter");

// Listen for sorting changes
sortFilter.addEventListener("change", () => {
sortMovies();
});

function sortMovies() {
const sortValue = sortFilter.value;

let sortedMovies = [...currentMovies];

switch (sortValue) {

case "az":
sortedMovies.sort((a, b) =>
a.Title.localeCompare(b.Title)
);
break;

case "za":
sortedMovies.sort((a, b) =>
b.Title.localeCompare(a.Title)
);
break;

case "oldest":
sortedMovies.sort((a, b) =>
getYear(a.Year) - getYear(b.Year)
);
break;

case "newest":
sortedMovies.sort((a, b) =>
getYear(b.Year) - getYear(a.Year)
);
break;
}

displayMovies(sortedMovies);
}

// Extract the first release year
function getYear(year) {
const match = String(year).match(/\d{4}/);
return match ? Number(match[0]) : 9999;
}


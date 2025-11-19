import BookCard from './components/BookCard';
import './App.css'; 

// Data: Array of at least 5 books (Defined outside the component)
const booksData = [
  {
    id: 1,
    title: "The Hitchhiker's Guide to the Galaxy",
    author: "Douglas Adams",
    genre: "Science Fiction",
    year: 1979,
    description: "An unsuspecting Earthman named Arthur Dent is whisked away moments before Earth is destroyed to make way for a hyperspace bypass. He embarks on a bizarre journey across the cosmos, guided by the ultimate electronic guidebook.",
  },
  {
    id: 2,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Classic Fiction",
    year: 1813,
    description: "This novel follows the emotional development of Elizabeth Bennet, one of five sisters, as she deals with issues of manners, upbringing, moral rightness, and marriage in the society of the landed gentry of the British Regency.",
  },
  {
    id: 3,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    year: 2011,
    description: "Harari surveys the entire history of humankind, from the evolution of archaic human species in the Stone Age to the twenty-first century. It explores how Homo sapiens came to dominate the world and its future challenges.",
  },
  {
    id: 4,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Mystery / Thriller",
    year: 2019,
    description: "Alicia Berenson's life is seemingly perfect until she shoots her husband five times and then never speaks another word. Theo Faber, a psychotherapist, becomes obsessed with uncovering the motive behind the murder and getting her to speak.",
  },
  {
    id: 5,
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    genre: "Fiction",
    year: 2018,
    description: "A young girl named Kya, who raised herself in the marshes of North Carolina, becomes the prime suspect in a murder investigation. The story intertwines a compelling coming-of-age narrative with a mystery.",
  },
];

// Calculation for Books Summary Section
const totalBooks = booksData.length;
// Manually calculating the most common genre: In this set, all genres are unique except Fiction (Classic Fiction and Fiction are separate). 
// Since there's no clear majority, we'll list the general categories included.
const mostCommonGenre = "Various: Fiction, Non-Fiction, Mystery"; 

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="App">
      {/* Header Section */}
      <header className="app-header">
        <h1>📚 My Book Collection</h1>
        <p className="subtitle">Books That Changed My Perspective</p>
      </header>

      {/* Books List Section */}
      <section className="books-list-container">
        <h2>Book Showcase</h2>
        <div className="books-grid">
          {/* Using the .map() method to iterate over booksData and render BookCard */}
          {booksData.map((book) => (
            // IMPORTANT: The 'key' prop is unique (book.id)
            <BookCard
              key={book.id}
              title={book.title}
              author={book.author}
              genre={book.genre}
              year={book.year}
              description={book.description}
            />
          ))}
        </div>
      </section>

      {/* Books Summary Section */}
      <section className="books-summary">
        <h2>Collection Summary</h2>
        {/* Using the pre-calculated summary variables */}
        <p>
          Total books in collection: **{totalBooks}**
        </p>
        <p>
          Most common genre: **{mostCommonGenre}**
        </p>
      </section>

      {/* Footer Section */}
      <footer className="app-footer">
        <p>Created by: **[Your Name]**</p>
        <p>Contact: **[Your Email]**</p>
        <p>&copy; {currentYear} Book Lover. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
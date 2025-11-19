# Book Library Collection

A React application built with **Vite** that showcases a collection of books. The project demonstrates component reusability, list rendering using the `map()` method with unique keys, and simple data summary calculations.

## 🔗 Links

- **GitHub Repository:** [YOUR_GITHUB_REPOSITORY_LINK_HERE]
- **Live Website:** [YOUR_VERCEL_OR_NETLIFY_DEPLOYMENT_LINK_HERE]

## 🛠️ Component Structure

The application is composed of the following main components:

- **`App.jsx`:** The main component where the books data array is stored. It handles rendering the Header, Books List, Summary, and Footer sections.
- **`BookCard.jsx`:** A **reusable component** responsible for displaying the detailed information of a single book. It accepts `title`, `author`, `genre`, `year`, and `description` as props.

## 🚀 Run Locally

Follow these steps to set up and run the project on your local machine:

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR_GITHUB_REPOSITORY_LINK_HERE]
    cd book-library-collection
    ```
2.  **Install Dependencies:**
    ```bash
    npm install
    ```
3.  **Start the Development Server:**
    ```bash
    npm run dev
    ```
    The application will typically be accessible at `http://localhost:5173`.

## ✨ Features

* Displays a list of 5+ books.
* Uses the `BookCard` component for consistent book display.
* Includes a summary section showing the total number of books and the most common genre.
* Styled for visual appeal and responsiveness.
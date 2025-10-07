import './index.css';
import { books } from './books';
import Book from './Book';

function App() {
  return (
    <>
      <h1>amazon best sellers</h1>
      <section className='booklist'>
        {books.map((book) => (
          <Book {...book} key={book.id} />
        ))}
      </section>
    </>
  );
}

export default App;

import React from 'react';
import './App.css';
import Stars from './components/Stars';
// Удаляем импорт StarsProps из types, так как он теперь в компоненте

const App: React.FC = () => {
  const movies = [
    { id: '1', title: 'Супермен', rating: 5, price: 1299 },
    { id: '2', title: 'Вестири', rating: 3, price: 899 },
    { id: '3', title: 'Одинокий странник', rating: 4, price: 899 },
  ];

  const invalidRatings = [0, 6, 2.5, -1];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Рейтинг фильмов</h1>
      </header>
      
      <main className="main-content">
        <section className="movies-section">
          <h2>Список фильмов</h2>
          <div className="movies-grid">
            {movies.map(movie => (
              <div key={movie.id} className="movie-card">
                <h3 className="movie-title">{movie.title}</h3>
                <div className="movie-rating">
                  <Stars count={movie.rating} />
                </div>
                <div className="movie-price">КУПИТЬ {movie.price}Р</div>
                <button className="details-button">ПОДРОБНЕЕ→</button>
              </div>
            ))}
          </div>
        </section>

        <section className="test-section">
          <h2>Тестовые случаи (не должны отображаться)</h2>
          <div className="test-cases">
            {invalidRatings.map((rating, index) => (
              <div key={index} className="test-case">
                <span>Рейтинг: {rating}</span>
                <Stars count={rating} />
                <span className="no-display-text">(не отображается)</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
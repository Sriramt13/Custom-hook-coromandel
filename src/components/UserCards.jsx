import { useState } from "react";
import useFetchData from "../hooks/useFetchData";

function UserCards() {
  const allCards = useFetchData("/cards.json");
  const [cards, setCards] = useState([]);
  const [count, setCount] = useState(0);

  const handleLoad = () => {
    const nextTwo = allCards.slice(count, count + 2);

    setCards((prevCards) => [...prevCards, ...nextTwo]);
    setCount((prevCount) => prevCount + 2);
  };

  const handleRemove = () => {
    setCards((prevCards) => prevCards.slice(0, -2));
    setCount((prevCount) => Math.max(prevCount - 2, 0));
  };

  return (
    <div className="user-cards">
      <h2>User Cards</h2>

      <div className="section-actions">
        <button className="primary-button" onClick={handleLoad}>
          Load Cards
        </button>
        <button className="secondary-button" onClick={handleRemove}>
          - 2
        </button>
      </div>

      <div className="cards-grid">
        {cards.map((user) => (
          <div className="user-card" key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserCards;
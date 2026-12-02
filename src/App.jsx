import { useEffect, useState } from "react";
import {
  initialBaseWeapons,
  randomCardsArray,
} from "./data/initialBaseWeapons";

import "./styles/App.css";
import { shuffleArray } from "./utils/shuflecard";
import { getRandomWeapons } from "./utils/getRandomWeapons";

const WEAPONS_API_URL =
  "https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/base_weapons.json";

function App() {
  const [baseWeapons, setBaseWeapons] = useState(initialBaseWeapons);
  const [randomCards, setRandomCards] = useState(randomCardsArray);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const updateScore = (mode) => {
    if (mode === "increment") {
      const newScore = score + 1;
      setScore(newScore);
      if (newScore >= highScore) {
        setHighScore(newScore);
      }
    }

    if (mode === "reset") {
      setScore(0);
    }
  };

  // fetching the weapons on the baseWeapons array
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(WEAPONS_API_URL);
        if (!response.ok) {
          throw new Error(response.status);
        }
        const data = await response.json();

        // taking only the img, name and url from the response
        const formatedWeapons = data
          .filter((weapon) => weapon.name && weapon.image)
          .map((weapon) => ({
            name: weapon.name,
            id: crypto.randomUUID(),
            url_img: weapon.image,
          }));

        // saving the formated array on the initial array
        setBaseWeapons(formatedWeapons);
        setRandomCards(getRandomWeapons(formatedWeapons, 8));
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  const handleRangeChange = (e) => {
    let number = Number(e.target.value);

    // seting the new random array using the algorithm and user input
    setRandomCards(getRandomWeapons(baseWeapons, number));
  };

  // handle the game
  const handleCardClick = (id) => {
    const clickedCard = randomCards.find((card) => card.id === id);
    if (!clickedCard) return;

    if (clickedCard.isClicked) {
      console.log("Game Over");
      updateScore("reset");
      const newGame = randomCards.map((card) => ({
        ...card,
        isClicked: false,
      }));

      return setRandomCards(shuffleArray(newGame));
    }

    const updateCards = randomCards.map((card) =>
      card.id === id ? { ...card, isClicked: true } : card,
    );

    setRandomCards(shuffleArray(updateCards));
    updateScore("increment");
  };

  return (
    <>
      <header>
        <div>
          <p>Select the number of cards</p>
          <input
            type="range"
            min={4}
            max={12}
            id="totalCards"
            name="numberCards"
            onChange={handleRangeChange}
          />
        </div>
        <div>
          <p>User Score: {score}</p>
          <p>High Score: {highScore}</p>
        </div>

        <div className="card">
          {randomCards.map((weapons) => (
            <div className="weapon-card" key={weapons.id}>
              <img
                onClick={() => handleCardClick(weapons.id)}
                src={weapons.url_img}
                alt={weapons.name}
              />
              <p>{weapons.name}</p>
            </div>
          ))}
        </div>
      </header>
    </>
  );
}

export default App;

import React from "react";
import Header from "/Components/Header";
import Status from "/Components/Status";
import Chips from "/Components/Chips";
import Letters from "/Components/Letters";
import Keyboard from "/Components/Keyboard";
import Confetti from "react-confetti";
import { languages } from "./languages";
import { getFarewellText, getRandomWord } from "./utils";
import { clsx } from "clsx";

export default function App() {
  const [currentWord, setCurrentWord] = React.useState(getRandomWord());
  console.log(currentWord)
  const [guessedLetters, setGuessedLetters] = React.useState([]);
  const numGuessesLeft = languages.length - 1;
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter),
  ).length;

  const isGameLost = wrongGuessCount >= numGuessesLeft;
  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter.toLowerCase()));
  const isGameOver = isGameWon || isGameLost;
  console.log(isGameWon);

  console.log(wrongGuessCount);

  const word = currentWord.split("");
  const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];

  const isLastGuessIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  const languageElements = languages.map((lang, index) => {
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color,
    };
    const isLanguageLost = index < wrongGuessCount;
    return (
      <Chips
        name={lang.name}
        styles={styles}
        key={lang.name}
        className={`chip ${isLanguageLost ? "lost" : ""}`}
      />
    );
  });

  const letterElements = word.map((letter, index) => {
    const letterClassName = clsx(
      "letter",
      isGameLost && !guessedLetters.includes(letter) && "missed-letter",
    );
    return (
      <Letters
        value={
          isGameLost || guessedLetters.includes(letter)
            ? letter.toUpperCase()
            : ""
        }
        key={index}
        className={letterClassName}
      />
    );
  });

  const keyboardElements = alphabet.map((letter) => {
    const lowerLetter = letter.toLowerCase();

    const isGuessed = guessedLetters.includes(lowerLetter);
    const isCorrect =
      isGuessed && currentWord.toLowerCase().includes(lowerLetter);
    const isWrong =
      isGuessed && !currentWord.toLowerCase().includes(lowerLetter);

    const className = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });

    return (
      <Keyboard
        key={letter}
        value={letter.toUpperCase()}
        function={addGuessLetters}
        disabled={isGameOver}
        guess={guessedLetters.includes(letter)}
        label={`letter ${letter}`}
        className={className}
      />
    );
  });

  function addGuessLetters(letter) {
    setGuessedLetters((prev) => {
      const letterSet = new Set(prev);
      letterSet.add(letter.toLowerCase());
      return Array.from(letterSet);
    });
  }

  const gameStatusClass = clsx("status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && isLastGuessIncorrect,
  });

  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return (
        <p className="farewell-msg">
          {getFarewellText(languages[wrongGuessCount - 1].name)}
        </p>
      );
    }

    if (isGameWon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      );
    }
    if (isGameLost) {
      return (
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      );
    }
  }

  function startNewGame() {
    setCurrentWord(getRandomWord);
    setGuessedLetters([]);
  }

  return (
    <main>
      {isGameWon && (
        <Confetti width={window.innerWidth} height={window.innerHeight} />
      )}
      <Header />
      <Status render={renderGameStatus()} className={gameStatusClass} />
      <div className="chips">{languageElements}</div>
      <div className="letters">{letterElements}</div>
      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {currentWord.includes(lastGuessedLetter)
            ? `Correct! The letter ${lastGuessedLetter} is in the word.`
            : `Sorry, the letter ${lastGuessedLetter} is not in the word.`}
          You have {numGuessesLeft} attempts left.
        </p>
        <p>
          Current word:{" "}
          {currentWord
            .split("")
            .map((letter) =>
              guessedLetters.includes(letter) ? letter + "." : "blank.",
            )
            .join(" ")}
        </p>
      </section>

      <div className="keyboard">{keyboardElements}</div>
      <div className="reset">
        {isGameOver && <button onClick={startNewGame}>New Game</button>}
      </div>
    </main>
  );
}

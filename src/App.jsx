import {React, useState} from "react"
import './App.css'
import AssemblyEndgame from './components/Header'
import languages from './components/languages'
import Lang from './components/Lang'
import { getFareWellText, getRandomWords } from "./components/utilis"
import clsx from "clsx"
import Confetti from "react-confetti"

function App() {
//state values
  const [currentWord, setCurrentWord] = useState(() => getRandomWords())
  const [guessedWord, setGuessedWord] = useState([])


// static values

let wrongGuessCount = 
     guessedWord.filter(letter => !currentWord.includes(letter)).length
const Alphabet = 
     "abcdefghijklmnopqrstuvwxyz"
const isGameWon = 
     currentWord.split("").every(letter => guessedWord.includes(letter))
const isGameLost = 
     wrongGuessCount >= languages.length - 1;
const lastGuessLetter= guessedWord[guessedWord.length - 1]
const lastGuessLetterIncorect = lastGuessLetter && !currentWord.includes(lastGuessLetter);
console.log(lastGuessLetterIncorect)
let isGameOver = 
     isGameWon || isGameLost

const gameWon = 
  <div className="gameWon">
    <h2>Game Won</h2>
    <p>Well Done! 🎉</p>
  </div>

const gameLost = 
<div className= "gameLost">
  <h2>Game Over</h2>
  <p>You lose! Better go start learning Assembly ☹️</p>
</div>

const gameOn = 
<div className= "status">
</div>

let status
if(isGameWon){
  status = gameWon
} else if (isGameLost) {
  status= gameLost
} else if (!isGameOver && lastGuessLetterIncorect) {
  status = <p className="fareWell">{getFareWellText(languages[wrongGuessCount - 1].name)}</p>
}
 else if (!isGameOver) {
  status= gameOn
}else{
  null
}


//functions
      const languageList = languages.map((language,index) => {
      const isLostLanguages = index < wrongGuessCount
      const lostLang = isLostLanguages ? language.name : '';
      console.log(lostLang)
      return(
      <Lang
        color={language.color}
        backgroundColor={language.backgroundColor}    
        name={language.name}
        className = {clsx('languages',{'lost' : isLostLanguages} )}
      >{language}
      </Lang>)})

      function handleGuess(letter) {
        setGuessedWord(prevLetters =>
          prevLetters.includes(letter) ?
            prevLetters :
            [...prevLetters, letter]
        )
      }

      const letterWord = currentWord.split("").map(item => 
      !isGameOver ? <span className="word" key={item.word}>
      {guessedWord.includes(item) && item.toUpperCase()}
      </span>: 
      <span className={clsx ('word', {'missedLetter' : !guessedWord.includes(item)})} key = {item.word}>{item.toUpperCase()}</span>
    )


      const keyPad = Alphabet.split("").map(item =>{
      const isGuessed = guessedWord.includes(item)
      const isCorrect = isGuessed & currentWord.includes(item)
      const isWrong = isGuessed & !currentWord.includes(item)
      return (
      <button
        onClick={() => handleGuess(item)}
        disabled= {isGameOver}
        aria-label = {item}
        className={clsx('keyBoard', { 'right-word': isCorrect, 'wrong-word' :isWrong })} // Conditionally apply classname
      >
        {item.toUpperCase()}
      </button>)})

      function startNewGame(){
        setCurrentWord(getRandomWords)
        setGuessedWord([])
      }
 const {width, height} = window.screen;
  // console.log(keyPad)
  return (
    <>
    {isGameWon && <Confetti 
    recycle= {Infinity}
    numberOfPieces={1000}
    width={width}
    height={height}
    />}
      <AssemblyEndgame />
      <div className="statusCon" aria-live="polite">{status}</div>
      <div className="sectionContainer">
        <section className='langContainer'>
          {languageList}
        </section>
      </div>
      <section className="wordContainer">
        <div className="wordCon">
          {letterWord}
        </div>
      </section>
      <div className="keyBoardCon">{keyPad}</div>
      { isGameOver && <button className="gameButton" onClick={startNewGame}>New Game</button>}
    </>
  )
}

export default App

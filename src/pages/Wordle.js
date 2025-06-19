import React, { useEffect, useState } from 'react';
import '../style/wordle.css'

const WORDS = ["CRANE", "BLUSH", "FJORD", "VITAL", "SWING", "MORPH", "GLIDE", "PUNCH", "BRICK", "SHOUT"];


const Wordle = () => {
  const [answere, setAnswere] = useState('');
 
  const [board, setBoard] = useState(
    Array(6).fill(
      Array(5).fill(
        {
          value: '',
          color: 'white'
        }
      )
    )
  );
  
  const [currWord, setCurrWord] = useState({
    index: 0,
    value: ''
  });

  useEffect(() => {
    setAnswere(WORDS[Math.floor(Math.random() * WORDS.length)])
  }, [])


  useEffect(() => {
    handleSolution();
    // eslint-disable-next-line
  }, [currWord.index]);

  function getColor(ele, index) {
    let indies = [];

    for (let i = 0; i < answere.length; i++) {
      if (answere[i].toUpperCase() === ele.toUpperCase()) {
        indies.push(i);
      }
    }

    if (indies.length && indies.includes(index)) {
      return "#D1FAE5" // 'green'
    } else if (indies.length) {
      return '#FFF9DB' // yellow
    } else {
      return "#F9FAFB" //'white';
    }
  }

  function handleSubmit() {
    if (currWord.value.length !== 5 || currWord.index > 5) {
      return;
    } else {
      let newboard = board;
      let newIndex = currWord.index + 1;
      newboard[currWord.index] = currWord.value.toUpperCase().split('').map(
        (ele, index) => (
          {
            value: ele,
            color: getColor(ele, index)
          }
        )
      );

      setBoard(newboard);

      setCurrWord(prev => (
        {
          value: "",
          index: newIndex
        }
      ));
    }
  }

  function handleSolution() {
    if (!currWord || !currWord.index) {
      return
    }

    if (board[currWord.index - 1].map(ele => ele.value).join('') === answere) {
      alert("You win" + currWord.value);
    } else if (currWord.index > 5) {
      alert('mathch draw' + currWord.value);
    }
  }

  function handleOnChange(e) {
    setCurrWord(prev => ({
      index: prev.index,
      value: e.target.value,
    }))
  }

  return (
    <div>
      <h2>{answere}</h2> {/*  This should be hidden */}
      <div className='board'>
        {board.map((word, index) => (
          <div className='words' key={index}> {
            word.map((letter, pos) => (
              <div className='letter' style={{ backgroundColor: letter.color }} key={pos}>
                {letter.value}
              </div>)
            )
          } </div>
        ))}
      </div>

      <div className='controls'>
        <input type='text' placeholder='Enter Word' value={currWord.value} onChange={(e) => handleOnChange(e)} />
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  )
}

export default Wordle;
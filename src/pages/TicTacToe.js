import React, { useState } from "react";

const TicTacToe = () => {
  let newBoard = ["", "", "", "", "", "", "", "", ""];
  const [board, setBoard] = useState(newBoard);
  const [nextMove, setNextMove] = useState(true);
  const [message, setMessage] = useState("");

  function handleOnClick(index) {
    let currentBoard = board;
    currentBoard[index] = nextMove ? 'X' : 'O';
    setBoard(currentBoard);
    setNextMove(!nextMove);
    checkResult(currentBoard[index])
  }

  function checkResult(currentPlayer) {
    const winnerPattern = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]

    for (let line of winnerPattern) {
      console.log(board, line, currentPlayer)
      if (currentPlayer === board[line[0]] && currentPlayer === board[line[1]] && currentPlayer === board[line[2]]) {
        setMessage("Winner is " + currentPlayer);
      }
    }

    if (!board.includes("")) {
      return setMessage("Match draw")
    }
  }  

  function resetBoard() {
    setBoard(newBoard);
    setMessage("");
  }

  return (
    <div className="tictactoe">
      <h2>Tic Tac Toe</h2>
      <div className="board" >
        {board.map((element, index) => (<div key={index} className="box" onClick={() => handleOnClick(index)}> {element} </div>))}
      </div>
      <button onClick={() =>  resetBoard() } > Reset </button>
      <div> {message}</div>
    </div>
  )

}
export default TicTacToe;
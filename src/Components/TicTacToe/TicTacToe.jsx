import React from 'react'
import './TicTacToe.css'
import cirlce_icon from '../Assets/circle.png'
import cross_icon from '../Assets/cross.png'

const TicTacToe = () => {
  return (
    <div className='container'> 
        <h1 className='title'>Tic Tac Toe</h1>
        <div className="board">
        </div>
        <button className="reset">Reset Game</button>
    </div>
    
  )
}

export default TicTacToe
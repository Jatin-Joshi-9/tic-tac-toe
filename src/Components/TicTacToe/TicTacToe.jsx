import React, { useRef, useState } from 'react'
import './TicTacToe.css'
import cirlce_icon from '../Assets/circle.png'
import cross_icon from '../Assets/cross.png'

let data =["","","","","","","","",""]

const TicTacToe = () => {

    let [count, setCount] = useState(0);
    let [lock, setLock]= useState(false);

    let titleRef =useRef(null);
    
    const toggle = (element, index) => {
        if(lock){
            return 0;
        }
        if(count===9){
            titleRef.current.innerHTML = "It's a Draw";
            setLock(true);
            return 0;
        }
        if(count%2===0){
            if(data[index]!==""){
                return 0;
            }
            element.target.innerHTML = `<img src= '${cross_icon}' alt="cross" />`;
            data[index]="cross";
            setCount(++count);
        }
        else{
            if(data[index]!==""){
                return 0;
            }
             element.target.innerHTML = `<img src= '${cirlce_icon}' alt="circle" />`;
            data[index]="circle";
            setCount(++count);
            
        }
        checkWinner();
    }
    const reset = () => {
        setCount(0);
        setLock(false);
        data =["","","","","","","","",""];
        titleRef.current.innerHTML = "Tic Tac Toe";
        let boxes = document.getElementsByClassName("boxes");
        for(let i=0;i<boxes.length;i++){
            boxes[i].innerHTML="";
        }
    }
    const checkWinner = () => {
        if(data[0]===data[1] && data[1]===data[2] && data[0]!==""){
            won(data[0]);
        }
        else if(data[3]===data[4] && data[4]===data[5] && data[3]!==""){
            won(data[3]);
        }
        else if(data[6]===data[7] && data[7]===data[8] && data[6]!==""){
            won(data[6]);
        }
        else if(data[0]===data[3] && data[3]===data[6] && data[0]!==""){
            won(data[0]);
        }
        else if(data[1]===data[4] && data[4]===data[7] && data[1]!==""){
            won(data[1]);
        }
        else if(data[2]===data[5] && data[5]===data[8] && data[2]!==""){
            won(data[2]);
        }
        else if(data[0]===data[4] && data[4]===data[8] && data[0]!==""){
            won(data[0]);
        }
        else if(data[2]===data[4] && data[4]===data[6] && data[2]!==""){
            won(data[2]);
        }
    }
    
    const won = (winner) => {
        setLock(true);
        if(winner==="cross"){
            titleRef.current.innerHTML = `<img src= '${cross_icon}' alt="cross" /> Wins`;
        }
        else{
            titleRef.current.innerHTML = `<img src= '${cirlce_icon}' alt="circle" /> Wins`;
        }
    }
    
    
    return (
        <div className='container'>
            <h1 className='title' ref={titleRef}>Tic Tac Toe</h1>
            <div className="board">
                <div className="row1">
                    <div className="boxes" onClick={(e) => toggle(e, 0)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 1)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 2)}></div>
                </div>

                <div className="row2">
                    <div className="boxes" onClick={(e) => toggle(e, 3)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 4)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 5)}></div>
                </div>

                <div className="row3">
                    <div className="boxes" onClick={(e) => toggle(e, 6)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 7)}></div>
                    <div className="boxes" onClick={(e) => toggle(e, 8)}></div>
                </div>
            </div>
            <button className="reset" onClick={reset}>Reset Game</button>
        </div>

    )
}

export default TicTacToe
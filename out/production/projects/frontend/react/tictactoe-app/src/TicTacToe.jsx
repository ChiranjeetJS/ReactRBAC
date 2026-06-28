import { useContext } from "react"
import { tictacContext } from "./TicTacToeReducer"

export default function TicTacToe() {
    const {state,dispatch} = useContext(tictacContext)

  const handleClick = (id) => {
    dispatch({type:"1VS1",payload:{player:"A"}})
  }
  const board = [1,2,3,4,5,6,7,8,9]
  return (
   <div className="outer-div">
    <h1> Tic Tac Toe</h1>
    <div className="tictac-div">
    {board.map((val) => (
      <button key={val}
      onClick={() => handleClick(val)}>
        
      </button>
    ))}
    </div>
   </div>
  );
}

import { createContext,useReducer } from "react";
export const tictacContext = createContext()
const winningCombination = [
    [1, 2, 3], [1, 4, 7], [1, 5, 9], [2, 5, 8], [3, 5, 7], [3, 6, 9], [4, 5, 6], [7, 8, 9]
]
const initialState = {
    count: 0,
    xPosition: [],
    yPosition: [],
    winner: null,
    winningComb: null,
    isAI: false,
    isAIHard: false

};


function validate(position, type) {
    let isWinningComb = true
    for (let comb of winningCombination) {
        isWinningComb = true;
        for (let pos of position) {
            if (!comb.includes(pos)) {
                isWinningComb = false;
                break;
            }
        }
        if (isWinningComb) {
            return { winningComb: comb, winner: 'Winner is ' + type }
        }

    }
    return null
}
function makeAIMove(xPosition, yPosition) {

}
const tictactoeReducer = (state, action) => {
    let { count,
        xPosition,
        yPosition,
        winner,
        winningComb,
        isAI,
        isAIHard } = state
    switch (action.type) {
        case "PLAY_MOVE": {
            const id = action.payload
            let newX = [...xPosition]
            let newY = [...yPosition]
            if(count%2===0){
                   newX.push(id)  
            }else{
                newY.push(id);
            }
            let result = null
            if(newX.length>=3){
              result = validate(newX,"A")
            }
            if(newY.length>=3){
             result = validate(newX,"A")
            }

            if(!result){
                winningComb = result.winningComb
                winner = result.winner
            }
          
            return {
                ...state,
                count:state.count+1,
                xPosition:newX,
                yPosition:newY,
                winner:gameWinner,
                winningComb:comb,
                isAI,
                isAIHard
            }

        }
    }
}
export const GameProvider = ({children}) => {
      const [state, dispatch] = useReducer(tictactoeReducer, initialState);
      return <tictacContext.Provider value = {{state,dispatch}}>
        {children}
      </tictacContext.Provider>

}

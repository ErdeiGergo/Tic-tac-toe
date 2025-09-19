import { useEffect, useState } from "react"
import Field from "./components/Field"

function App() {
  const [winner, setWinner] = useState<"o"|"x"|"draw"|undefined>()
  const [currentPlayer, setCurrentPlayer] = useState<"o"|"x">("x")
  const [gameField, setGameField] = useState<string[][]>([
      ['','',''], 
      ['','',''], 
      ['','','']
  ]) 

  const setOwner = (row:number, col:number) => {
    if(winner != undefined) return

    let newGameField = [...gameField]
    newGameField[row][col] = currentPlayer
    setCurrentPlayer(prev => prev == 'o' ? 'x' : 'o')
    setGameField(newGameField)
  }

  const runTest = () =>{
    // vízszintes
    gameField.forEach(row =>{
      if (row[0] !== '' &&
        row[0] === row[1] &&
        row[1] === row[2]
      ){
        setWinner(row[0] as 'x'|'o')
        return
      }
    })
    // függőleges
    for(let col = 0; col < gameField[0].length; col++){
      if (gameField[0][col] !== '' &&
        gameField[1][col] == gameField[0][col] &&
        gameField[2][col] == gameField[1][col]
      ){
        setWinner(gameField[0][col] as 'x'|'o')
        return
      }
    }
    // átlós
    if(gameField[0][0] !== '' &&
      gameField[1][1] === gameField[0][0] &&
      gameField[2][2] === gameField[1][1]
    ){
      setWinner(gameField[0][0] as 'x'|'o')
      return
    }

    if(gameField[0][2] !== '' &&
      gameField[1][1] === gameField[0][2] &&
      gameField[2][0] === gameField[0][2]
    ){
      setWinner(gameField[0][2] as 'x'|'o')
      return
    }

    //draw
    for(let i = 0; i < gameField.length; i++){
      for (let j = 0; j < gameField.length; j++) {
        if(gameField [i][j] == ''){
          return
        }  
      }      
    }
    setWinner("draw")
  }

  useEffect(runTest, [gameField])

  return (
    <div>
      {
        winner && <h1 className={winner}>{winner}</h1>
      }
      <section className="gameField">
        {
          gameField.map((row, rowIdx) => {
            return row.map((e, colIdx) => <Field owner={e} row={rowIdx} col={colIdx} setOwner={setOwner}/>)
          })
        }
      </section>
    </div>
  )
}

export default App

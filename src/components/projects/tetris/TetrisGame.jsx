// import { useEffect } from "react";
import { IoStatsChartSharp } from "react-icons/io5";

// import Board from "./Board";
// import Keyboard from "./Keyboard";
// import GameOver from "./GameOver";
// import GameStats from "./Stats";
// import Error from "./Error";

const TetrisGame = () => {
    // const { gameStatus, showStats, setShowStats, wordError } = useWordleContext();

    // useEffect(() => {
    //     if (wordError) {
    //         console.log(wordError);
    //     }
    // },[wordError]);
    
    return (
        <div className="tetris-container">
            <div className="tetris-header">
                <h2>Tetris</h2>
            </div>
            <div className="tetris-stats">
                <button 
                    onClick={() => console.log('show stats')}
                    aria-label="statistic button"
                    alt="Statistics button"
                >{<IoStatsChartSharp size="1.5em" />}</button>
            </div>
            <div className="tetris-game">
                {/* Error handling for game loading */}
                {/* GameBoard */}
                {/* 
                    game status
                    game over
                 */}

            </div>
            {/*  Show Stats?  */}
        </div>
    )
}

export default TetrisGame;
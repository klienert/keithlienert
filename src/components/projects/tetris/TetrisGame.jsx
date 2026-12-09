import { useEffect } from "react";
import { IoStatsChartSharp } from "react-icons/io5";
import { useTetrisContext } from "./tetris-context";
// import Board from "./Board";
// import Keyboard from "./Keyboard";
// import GameOver from "./GameOver";
// import GameStats from "./Stats";
// import Error from "./Error";

const TetrisGame = () => {
    const { 
        board, 
        gameStatus,
        resetGame,        
        showStats,
        setShowStats
    } = useTetrisContext();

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
                    onClick={() => setShowStats(true)}
                    aria-label="statistic button"
                    alt="Statistics button"
                >{<IoStatsChartSharp size="1.5em" />}</button>
            </div>
            <div className="tetris-game">
                {/* Error handling for game loading */}
                {gameStatus === 'playing' ? (
                    <>Game is in Play</>
                ) : (
                    <>Game is NOT in play</>
                )}
            </div>
            {/*  Show Stats?  */}
        </div>
    )
}

export default TetrisGame;
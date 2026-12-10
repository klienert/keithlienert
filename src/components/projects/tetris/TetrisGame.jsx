// import { useEffect } from "react";
// import { IoStatsChartSharp } from "react-icons/io5";
// import { useTetrisContext } from "./tetris-context";
import Display from "./Display";

const TetrisGame = () => {
    // const { 
    //     // board, 
    //     gameStatus,
    //     // resetGame,        
    //     // showStats,
    //     setShowStats
    // } = useTetrisContext();
        
    return (
        <div className="tetris-container">
            <div className="tetris-header">
                <h2>Tetris</h2>
            </div>
            {/* <div className="tetris-stats">
                <button 
                    onClick={() => setShowStats(true)}
                    aria-label="statistic button"
                    alt="Statistics button"
                >{<IoStatsChartSharp size="1.5em" />}</button>
            </div> */}
            <div className="tetris-game">
                <div>
                    Game
                    {/* {gameStatus === 'playing' ? (
                        <>Game is in Play</>
                    ) : (
                        <>Game is NOT in play</>
                    )} */}
                </div>
                <aside>
                    <div>
                        <Display text="Score" />
                        <Display text="Rows" />
                        <Display text="Level" />
                    </div>                    
                </aside>                
            </div>
        </div>
    )
}

export default TetrisGame;
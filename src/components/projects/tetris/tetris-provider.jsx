import { useState, useEffect, useCallback } from "react";
import { TetrisContext } from "./tetris-context";

const TetrisProvider = ( { childeren } ) => {
    // game history

    // game board
    const [board, setBoard] = useState([
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
    ]);

    const [gameStatus, setGameStatus] = useState('playing'); // playing, won, lost
    const [tetrominoes, setTetrominoes] = useState([
        
    ])

    const value = {
        board, 
        gameStatus,
        resetGame,
        currGameData,
        stats,
        showStats,
        setShowStats,        
    }

    return (
        <TetrisContext.Provider value={value}>
            {childeren}
        </TetrisContext.Provider>
    )
}

export default TetrisProvider;
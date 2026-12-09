import { useTetrisContext } from "./tetris-context";

const Board = () => {
    const { board } = useTetrisContext();

    return (
        <div className="tetris-board">
            {board.map((row, idx) => (
                <div className="tetris-board-row" key={idx}>
                    {row.map((block, index) => (
                        <div
                            key={index}                            
                        >*</div>
                    ))}
                </div>
            ))}
        </div>
    )
}

export default Board;
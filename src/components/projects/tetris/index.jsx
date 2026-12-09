import '../../../assets/css/pages/projects/tetris.css';
import TetrisGame from './TetrisGame';
import TetrisProvider from './tetris-provider';

const Tetris = () => {

    return (
        <TetrisProvider>
            <TetrisGame />
        </TetrisProvider>
    )
}

export default Tetris;
import { createContext, useContext } from 'react';

export const TetrisContext = createContext();

export const useTetrisContext = () => {
    const context = useContext(TetrisContext);

    if (!context) {
        throw new Error('useTetrisContext must be used within a TetrisContext.Provider');
    }
    return context;
}
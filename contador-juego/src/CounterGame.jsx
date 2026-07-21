import { useReducer, useRef, useEffect, useCallback } from "react";

const initialState = { count: 0, history: [] };

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return {
                count: state.count + 1,
                history: [...state.history, `+1 (Nuevo valor: ${state.count + 1})`]
            };
        case "decrement":
            return {
                count: state.count - 1,
                history: [...state.history, `-1 (Nuevo valor: ${state.count - 1})`]
            };
        case "reset":
            return initialState;
        default:
            return state;
    }
}

export default function CounterGame() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const incrementBtnRef = useRef(null);

    useEffect(() => {
        if (incrementBtnRef.current) {
            incrementBtnRef.current.focus();
        }
    }, []);

    const handleIncrement = useCallback(() => {
        dispatch({ type: "increment" });
    }, []);

    const handleDecrement = useCallback(() => {
        dispatch({ type: "decrement" });
    }, []);

    const handleReset = useCallback(() => {
        dispatch({ type: "reset" });
    }, []);
    
    return (
        <div>
            <h2>Contador: {state.count}</h2>

            <div style={{ gap: '10px', display: 'flex', marginTop: '20px' }}>
                {/* <button onClick={() => dispatch({ type: "increment" })}>+</button> */}
                <button ref={incrementBtnRef} onClick={handleIncrement}>+</button>
                {/* <button onClick={() => dispatch({ type: "decrement" })}>-</button> */}
                <button onClick={handleDecrement}>-</button>
                {/* <button onClick={() => dispatch({ type: "reset" })}>Reset</button> */}
                <button onClick={handleReset}>Reset</button>
            </div>

            <h3>Historial de Cambios</h3>
            <ul>
                {state.history.map((entry, index) => (
                    <li key={index}>{entry}</li>
                ))}
            </ul>
        </div>
    );
}

import { useReducer } from "react";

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
    
    return (
        <div>
            <h2>Contador: {state.count}</h2>

            <div style={{ gap: '10px', display: 'flex', marginTop: '20px' }}>
                <button onClick={() => dispatch({ type: "increment" })}>+</button>
                <button onClick={() => dispatch({ type: "decrement" })}>-</button>
                <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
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

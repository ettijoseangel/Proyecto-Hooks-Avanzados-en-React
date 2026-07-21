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
      if (state.count === 0) return state; // Previene números negativos
      
      return { 
        count: state.count - 1, 
        history: [...state.history, `-1 (Nuevo valor: ${state.count - 1})`] 
      };
    case "undo": {
      if (state.history.length === 0) return state;

      const lastEntry = state.history[state.history.length - 1];
      let revertedCount = state.count;

      if (lastEntry.startsWith("+")) {
        revertedCount -= 1;
      } else if (lastEntry.startsWith("-")) {
        revertedCount += 1;
      }

      return {
        count: revertedCount,
        history: state.history.slice(0, -1)
      };
    }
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

  const handleUndo = useCallback(() => {
    dispatch({ type: "undo" });
  }, []);

  const handleReset = useCallback(() => {
    dispatch({ type: "reset" });
  }, []);

  return (
    <div>
      <h2>Contador: {state.count}</h2>
      
      <div style={{ gap: '10px', display: 'flex', marginBottom: '20px' }}>
        <button ref={incrementBtnRef} onClick={handleIncrement}>+</button>
        <button onClick={handleDecrement}>-</button>
        <button onClick={handleUndo} disabled={state.history.length === 0}>Deshacer</button>
        <button onClick={handleReset}>Reset</button>
      </div>

      <h3>Historial de cambios:</h3>
      <ul>
        {state.history.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}
import { useReducer, useRef, useEffect, useCallback, useState } from "react";

const initialState = { count: 0, history: [] };

// Funcion para inicializar el estado leyendo del localStorage
function init(defaultState) {
  const savedState = localStorage.getItem("counterState");
  return savedState ? JSON.parse(savedState) : defaultState;
}

function reducer(state, action) {
  switch (action.type) {
    case "increment": {
      // Si recibimos un payload, sumamos esa cantidad; si no, sumamos 1
      const amount = action.payload || 1;
      return {
        count: state.count + amount,
        history: [
          ...state.history,
          `+${amount} (Nuevo valor: ${state.count + amount})`,
        ],
      };
    }
    case "decrement":
      if (state.count === 0) return state; // Previene números negativos
      return {
        count: state.count - 1,
        history: [...state.history, `-1 (Nuevo valor: ${state.count - 1})`],
      };
    case "undo": {
      if (state.history.length === 0) return state;

      const lastEntry = state.history[state.history.length - 1];

      // Estraemos el numero del historial (ej. de "+5" extrae 5, de "-1" extrae -1)
      const changeString = lastEntry.split(" ")[0];
      const changeAmount = parseInt(changeString, 10);

      return {
        // Al restar el "changeAmount", si era positivo se resta, y si era negativo (ej. --1) se suma. ¡Matemáticas!
        count: state.count - changeAmount,
        history: state.history.slice(0, -1),
      };
    }
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function CounterGame() {
  // Pasamos 'init' como tercer argumento a useReducer
  const [state, dispatch] = useReducer(reducer, initialState, init);

  // Nuevo estado para controlar el valor del input
  const [customAmount, setCustomAmount] = useState(1);

  const incrementBtnRef = useRef(null);

  //Efecto que guarda el estado en localStorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem("counterState", JSON.stringify(state));
  }, [state]);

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

  // Nueva función que envía el valor del input como payload
  const handleCustomIncrement = useCallback(() => {
    dispatch({ type: "increment", payload: customAmount });
  }, [customAmount]);

  const handleUndo = useCallback(() => {
    dispatch({ type: "undo" });
  }, []);

  const handleReset = useCallback(() => {
    dispatch({ type: "reset" });
  }, []);

  return (
    <div>
      <h2>Contador: {state.count}</h2>

      <div style={{ gap: "10px", display: "flex", marginBottom: "20px" }}>
        <button ref={incrementBtnRef} onClick={handleIncrement}>
          +
        </button>
        <button onClick={handleDecrement}>-</button>
        <button onClick={handleUndo} disabled={state.history.length === 0}>
          Deshacer
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>

      {/* Nueva sección para el input personalizado */}
      <div
        style={{
          marginBottom: "20px",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <label style={{ marginRight: "10px" }}>Incrementar por:</label>
        <input
          type="number"
          value={customAmount}
          onChange={(e) => setCustomAmount(Number(e.target.value))}
          style={{ width: "60px", marginRight: "10px" }}
        />
        <button onClick={handleCustomIncrement}>Sumar cantidad</button>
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

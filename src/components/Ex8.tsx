import React, { useReducer } from "react";

type State = {
  name: string;
  email: string;
};

type Action =
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_EMAIL"; payload: string }
  | { type: "RESET" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    case "RESET":
      return { name: "", email: "" };
    default:
      return state;
  }
}

export default function Ex8() {
  const [state, dispatch] = useReducer(reducer, { name: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Tên: ${state.name}\nEmail: ${state.email}`);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "300px", margin: "20px auto" }}>
      <h3>Thông tin người dùng</h3>
      <div style={{ marginBottom: "10px" }}>
        <label>Tên: </label>
        <input
          type="text"
          value={state.name}
          onChange={(e) => dispatch({ type: "SET_NAME", payload: e.target.value })}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <label>Email: </label>
        <input
          type="email"
          value={state.email}
          onChange={(e) => dispatch({ type: "SET_EMAIL", payload: e.target.value })}
        />
      </div>
      <button type="submit">Lưu</button>
      <button type="button" onClick={() => dispatch({ type: "RESET" })} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </form>
  );
}

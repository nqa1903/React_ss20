import { useReducer } from "react";

const data = [
  { id: 1, name: "Apple iPhone 13", description: "Smartphone mới nhất của Apple" },
  { id: 2, name: "Samsung Galaxy S21", description: "Smartphone flagship của Samsung" },
  { id: 3, name: "OnePlus 9 Pro", description: "Smartphone hiệu suất cao từ OnePlus" },
  { id: 4, name: "Google Pixel 6", description: "Điện thoại thông minh của Google" },
  { id: 5, name: "Xiaomi Mi 11", description: "Điện thoại thông minh giá rẻ" },
];

type State = {
  keyword: string;
  results: typeof data;
};

type Action = { type: "SET_KEYWORD"; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "SET_KEYWORD": {
      const keyword = action.payload.toLowerCase();
      const filtered = data.filter(
        (item) =>
          item.name.toLowerCase().includes(keyword) ||
          item.description.toLowerCase().includes(keyword)
      );
      return { keyword: action.payload, results: filtered };
    }
    default:
      return state;
  }
}

export default function Ex9() {
  const [state, dispatch] = useReducer(reducer, {
    keyword: "",
    results: data,
  });

  return (
    <div style={{ maxWidth: "700px", margin: "20px auto", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center" }}>Tìm kiếm sản phẩm</h2>
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm..."
        value={state.keyword}
        onChange={(e) => dispatch({ type: "SET_KEYWORD", payload: e.target.value })}
        style={{
          width: "100%",
          padding: "10px",
          margin: "20px 0",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />
      {state.keyword && (
        <p>
          {state.results.length} kết quả tìm thấy cho "{state.keyword}"
        </p>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
        {state.results.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
            }}
          >
            <h4>{item.name}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState } from "react"

export default function Ex1() {
    const [count , setCount] = useState("");
    const [error, setError] = useState("")
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setCount(value);
        if(count.length >= 5){
            setError("Chuoi nhap vao lon hon 5 ky tu");
        }else{
            setError("");
        }
    }
  return (
    <div>
        <h3>Bai 1</h3>
        <p>Kiem tra do dai chuoi nhap vao</p>
        <input type="text" placeholder="nhap vao day" onChange={handleChange}/>
        {error && <p>{error}</p>}
    </div>
  )
}

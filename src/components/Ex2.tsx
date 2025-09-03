import { useState } from "react"

export default function Ex2() {
    const [name , setName] = useState("");
    const [email , setEmail] = useState("");
    const [submitted , setSubmitted] = useState(false);

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        const {name , value} = e.target;
        if(name === "name"){
            setName(value)
        }
        if(name === "email"){
            setEmail(value);
        }
    }

    const handleSubmit = (e:React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(name === "" || email === ""){
            setSubmitted(false);
        }else{
            setSubmitted(true)
        }
    }
  return (
    <div>
      <h3>Bai 2</h3>
      <h2>Thong tin nguoi dung</h2>
      <form action="">
        <input type="text" placeholder="nhap ten" onChange={handleChange} name="name" value={name}/>
        <input type="text" placeholder="nhap email" onChange={handleChange} name="email" value={email}/>
        <button type="submit" onClick={handleSubmit}>Gui</button>
      </form>
      {submitted && <div><p>Ten : {name}</p> <p>Email : {email}</p></div>}
    </div>
  )
}

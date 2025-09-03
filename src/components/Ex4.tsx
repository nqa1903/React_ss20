import { useEffect, useState } from "react"

export default function Ex4() {
    const [title , setTitle] = useState("")
    useEffect(()=>{
        if(title){
            document.title = title;
        }else{
            document.title = "";
        }
    } , [title])
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value)
    }
  return (
    <div>
      <h3>Bai 4</h3>
      <h3>Chao ming ban den voi trang cua toi</h3>
      <input type="text" placeholder="Nhap tieu de" onChange={handleChange}/>
      <p>Tieu de trang se thay doi khi ban nhap ten vao truong</p>
    </div>
  )
}

import { useEffect, useState } from 'react'

export default function Ex5() {
    const [count , setCount] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => {
            setCount((prev) => prev + 1)
        },1000);
        return () => {
            clearInterval(timer);
            console.log("Timer da duoc don dep");
        }
    } , [])
  return (
    <div>
      <h3>Bai 5</h3>
      <p>Thoi gian : {count}</p>
    </div>
  )
}

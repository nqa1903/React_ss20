import { useEffect, useRef, useState } from "react";

export default function Ex6() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);
  return (
    <div>
      <h3>Bai 6</h3>
      <h3>Ung dung react voi modal va focus input</h3>
      <button onClick={() => setIsOpen(true)}>Mo modal</button>
      {isOpen && (
        <div>
          <h3>Dang nhap</h3>
          <input type="text" placeholder="nhap ten nguoi dung" />
          <button onClick={() => setIsOpen(false)}>Dong</button>
        </div>
      )}
    </div>
  );
}

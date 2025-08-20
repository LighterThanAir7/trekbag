import Button from "./Button.jsx";
import {useRef, useState} from "react";

export default function AddItemForm({ onAddItem }) {
  const [itemText, setItemText] = useState('');
  const itemInputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!itemText) {
      alert("Item can't be empty"); // In future change with error message or toast
      return;
    }

    onAddItem(itemText);
    setItemText('');
    itemInputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add an item</h2>
      <input ref={itemInputRef} type="text" value={itemText} onChange={(e) => setItemText(e.target.value)} autoFocus />
      <Button>Add to list</Button>
    </form>
  );
}
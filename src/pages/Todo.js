import React, { useEffect, useState } from "react";

const Todo = () => {
  const [notes, setNotes] = useState(JSON.parse(localStorage.getItem("todonote")));
  const [note, setNote] = useState("");
  const [editVal, setEditVal] = useState(null);

  useEffect(() => {
    localStorage.setItem("todonote", JSON.stringify(notes))
  }, [notes])

  const handleOnCreate = () => {
    const trimmedNote = note.trim();
    if (!trimmedNote) return;
    setNotes((prev) => [...prev, trimmedNote]);
    setNote("");
  };

  const handleOnEdit = (index) => {
    setEditVal({ id: index, value: notes[index] });
  };

  const handleOnDelete = (index) => {
    setNotes((prev) => prev.filter((_, ind) => ind !== index));
  };

  const handleOnEditButton = () => {
    if (!editVal.value.trim()) return;
    setNotes((prev) =>
      prev.map((ele, ind) => (ind === editVal.id ? editVal.value : ele))
    );
    setEditVal(null);
  };

  return (
    <div style={{ width: "500px", margin: "auto" }}>
      <h3>Notes</h3>
      <ul>
        {notes.map((element, index) => (
          <li key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ flex: 1, textAlign: "left" }}>{element}</span>
            <button onClick={() => handleOnEdit(index)}>Edit</button>
            <button onClick={() => handleOnDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
        
     
      <h3>Create Note</h3>
      <div  style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <input type="text" onChange={(e) => setNote(e.target.value)} value={note} required />
      <button onClick={handleOnCreate}>Create</button>
      
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
      {editVal && (
        <div>
          <input
            value={editVal.value}
            type="text"
            onChange={(e) => setEditVal({ ...editVal, value: e.target.value })}
          />
          <button onClick={handleOnEditButton}>Save</button>
        </div>
      )}
      </div>
    </div>
  );
};

export default Todo;

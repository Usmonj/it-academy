import "./App.css";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "./firebase/config";
import { useCollection } from "./hooks/useCollection";

function App() {
  const { data } = useCollection("product");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (!title || !price) {
      alert("Iltimos, nomini va narxini kiriting.");
      return;
    }

    try {
      if (editId) {
        const dataRef = doc(db, "product", editId);
        await updateDoc(dataRef, {
          title,
          price: Number(price),
        });

        setEditId(null);
      } else {
        await addDoc(collection(db, "product"), {
          title,
          price: Number(price),
        });
      }

      setTitle("");
      setPrice("");
    } catch (error) {
      console.error("Operatsiya bajarishda xatolik: ", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "product", id));

      if (editId === id) {
        setEditId(null);
        setTitle("");
        setPrice("");
      }
    } catch (error) {
      console.error("Hujjatni o'chirishda xatolik: ", error);
    }
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setTitle(item.title);
    setPrice(item.price);
  };

  return (
    <>
      <form onSubmit={handlesubmit}>
        <input
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="title"
          value={title}
        />
        <input
          onChange={(e) => setPrice(e.target.value)}
          type="number"
          placeholder="price"
          value={price}
        />

        <button type="submit">{editId ? "Update" : "Add"}</button>

        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setTitle("");
              setPrice("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <h1>Vite + React</h1>

      <ul>
        {data &&
          data.map((item) => {
            const isEditingItem = editId === item.id;
            return (
              <li key={item.id} style={{ opacity: isEditingItem ? 0.6 : 1 }}>
                <h4>{item.title}</h4>
                <span>{item.price}</span>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{ backgroundColor: "red" }}
                  disabled={isEditingItem}
                >
                  delete
                </button>

                <button
                  onClick={() => handleEdit(item)}
                  disabled={isEditingItem}
                >
                  edit
                </button>
              </li>
            );
          })}
      </ul>
    </>
  );
}

export default App;

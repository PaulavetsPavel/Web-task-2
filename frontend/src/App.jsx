import { useState, useEffect, useRef } from "react";
import ImageCard from "./components/ImageCard";

const App = () => {
  const [images, setImages] = useState([]);
  const [caption, setCaption] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:3001/api/images")
      .then((res) => res.json())
      .then(setImages);
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    const file = fileInputRef.current?.files[0];
    if (!file) return alert("Выберите файл");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("caption", caption || file.name);

    const res = await fetch("http://localhost:3001/api/images", {
      method: "POST",
      body: formData,
    });
    const newImage = await res.json();
    setImages((prev) => [...prev, newImage]);
    setCaption("");
    fileInputRef.current.value = "";
  };

  const handleUpdate = async (id, newCaption) => {
    const res = await fetch(`http://localhost:3001/api/images/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caption: newCaption }),
    });
    const updated = await res.json();
    setImages((prev) => prev.map((img) => (img.id === id ? updated : img)));
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3001/api/images/${id}`, { method: "DELETE" });
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Моя галерея</h1>

      {/* Форма загрузки */}
      <form onSubmit={handleUpload} style={{ marginBottom: "30px" }}>
        <input type="file" accept="image/*" ref={fileInputRef} required />
        <input
          type="text"
          placeholder="Подпись к фото"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          style={{ marginLeft: "10px", width: "200px" }}
        />
        <button type="submit" style={{ marginLeft: "10px" }}>
          Загрузить
        </button>
      </form>

      {/* Галерея */}
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {images.map((img) => (
          <ImageCard
            key={img.id}
            image={img}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default App;

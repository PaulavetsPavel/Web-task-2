import { useState, useEffect, useRef } from "react";
const ImageCard = ({ image, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [caption, setCaption] = useState(image.caption);
  const inputRef = useRef(null);

  const handleSave = async () => {
    await onUpdate(image.id, caption);
    setIsEditing(false);
  };

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
    }
  }, [isEditing]);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        margin: "10px",
        width: "200px",
      }}
    >
      <img
        src={`http://localhost:3001${image.url}`}
        alt={image.caption}
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />
      {isEditing ? (
        <div>
          <input
            ref={inputRef}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            style={{ width: "100%", marginBottom: "5px" }}
          />
          <button onClick={handleSave} style={{ marginRight: "5px" }}>
            Сохранить
          </button>
          <button onClick={() => setIsEditing(false)}>Отмена</button>
        </div>
      ) : (
        <div>
          <p>{caption}</p>
          <button
            onClick={() => setIsEditing(true)}
            style={{ marginRight: "5px" }}
          >
            ✏️
          </button>
          <button onClick={() => onDelete(image.id)} style={{ color: "red" }}>
            🗑️
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageCard;

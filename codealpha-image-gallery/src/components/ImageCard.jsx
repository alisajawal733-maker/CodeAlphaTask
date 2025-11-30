import React from "react";

function ImageCard({ img, onClick }) {
  return (
    <div className="image-card" onClick={() => onClick(img)}>
      <img src={img.src} alt={img.alt} className="image" />
    </div>
  );
}

export default ImageCard;

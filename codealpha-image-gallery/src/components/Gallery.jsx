import React, { useState } from "react";
import Modal from "./Modal";
import images from "../data";

function Gallery() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="gallery-container">
      {images.map((img, index) => (
        <div key={index} className="image-card" onClick={() => setSelectedImg(img)}>
          <img src={img.src} alt={img.alt} />
        </div>
      ))}
      {selectedImg && <Modal img={selectedImg} onClose={() => setSelectedImg(null)} />}
    </div>
  );
}

export default Gallery;

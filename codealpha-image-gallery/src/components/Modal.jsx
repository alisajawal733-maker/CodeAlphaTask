import React from "react";

function Modal({ img, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <span className="close">&times;</span>
      <img className="modal-content" src={img.src} alt={img.alt} />
      <div className="caption">{img.alt}</div>
    </div>
  );
}

export default Modal;

import React from "react";
import "./../App.css"; // import global styles

function ClassCard({ classData, booking }) {
  const { id, name, trainer, slots } = classData;

  return (
    <div className="class-card">
      <h2>{name}</h2>
      <p>Trainer: {trainer}</p>
      <p>Available Slots: {slots}</p>
      {slots > 0 ? (
        <button onClick={() => booking(id)}>Book</button>
      ) : (
        <p className="fully-booked">Fully Booked</p>
      )}
    </div>
  );
}

export default ClassCard;

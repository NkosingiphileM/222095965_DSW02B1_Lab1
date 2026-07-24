import React from "react";
import ClassCard from "./ClassCard";

function ClassList({ classes, booking}) {
  return (
    <div>
      {classes.map((cls) => (
        <ClassCard key={cls.id} classData={cls} booking= {booking} />
      ))}
    </div>
  );
}

export default ClassList;

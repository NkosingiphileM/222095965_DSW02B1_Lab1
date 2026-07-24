import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ClassList from "./components/ClassList";

function App() {
  const [classes, setClasses] = useState([ //used to add the state and update it 
    { id: 1, name: "Step Aerobics", trainer: "Langelihle", slots: 10 },
    { id: 2, name: "Pilates", trainer: "Nkosingiphile", slots: 3 },
    { id: 3, name: "Zumba", trainer: "Siphelele", slots: 7 },
  ]);

  useEffect(() => { // i use this for when the classes state changes so it can run the function inside
    console.log("Class bookings updated.");
  }, [classes]);

  const handleBooking = (id) => {
    setClasses((prevClasses) =>
      prevClasses.map((cls) =>//class
    // run the function of each item in the array which is classes
      
        //if the current class is clicked and has slots then return the slot -1
        cls.id === id && cls.slots > 0
          ? { ...cls, slots: cls.slots - 1 }
          : cls
          // an if statement(ternary operato)
      )
    );
  };

  return (
    <div>
      <Header />
      <ClassList classes={classes} booking ={handleBooking} />
      <Footer />
    </div>
  );
}

export default App;

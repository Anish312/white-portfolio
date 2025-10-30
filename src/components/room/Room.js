import React from "react";
import "./Room.css";
function Room() {
  return (
    <div className="room">
      <iframe
        src="https://raycasting-game.vercel.app/"
        style={{ width: "100%", height: "100%", border: "none" }}
        title="External Website"
      />
    </div>
  );
}

export default Room;

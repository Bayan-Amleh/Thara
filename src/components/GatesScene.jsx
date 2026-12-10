
import { useState } from "react";
import { Link } from "react-router-dom";
import doorsImg from "../assets/doors.jpg";
import "./gates.css";
const doors = [
  {
    id: 1,
    left: 2.7,
    width: 10.8,
    city: "Gaza",
    link: "/cities/gaza",
    label: { x: 50, y: 23},
    keyhole: { x: 50, y: 60 },
  },
  {
    id: 2,
    left: 16.7,
    width: 10.8,
    city: "Jenin",
    link: "/cities/jenin",
    label: { x: 45, y: 23 },
   keyhole: { x: 44, y: 60 },
  },
  {
    id: 3,
    left: 28.5,
    width: 10.8,
    city: "Ramallah",
    link: "/cities/ramallah",
    label: { x: 56,y: 25 },
   keyhole: { x: 56, y: 60 },
  },
  {
    id: 4,
    left: 40.3,
    width: 19.4,
    city: "Jerusalem",
    link: "/cities/jerusalem",
    double: true,
    label: { x: 50, y: 16},
  keyhole: { x: 48, y: 60 },
  },
  {
    id: 5,
    left: 59.7,
    width: 10.8,
    city: "Hebron",
    link: "/cities/hebron",
    label: { x: 50, y: 25 },
    keyhole: { x: 50, y: 62 },
  },
  {
    id: 6,
    left: 72.6,
    width: 10.8,
    city: "Bethlehem",
    link: "/cities/bethlehem",
    label: { x: 50, y: 25 },
    
    keyhole: { x: 51, y: 62 },
  },
  {
    id: 7,
    left: 86.6,
    width: 10.8,
    city: "Nablus",
    link: "/cities/nablus",
    label: { x: 50, y: 23},
    keyhole: { x: 48, y: 60 },
  },
];
function GatesScene() {
  const [openDoor, setOpenDoor] = useState(null);
  const [keyPosition, setKeyPosition] = useState({
  x: 0,
  y: 0,
});

const [showKey, setShowKey] = useState(false);
const [targetDoor, setTargetDoor] = useState(null);
const [isNearDoor, setIsNearDoor] = useState(false);

  return (
    <main className="gate-scene">


<div
  className="gate-stage"
  onMouseMove={(event) => {
    setKeyPosition({
      x: event.clientX,
      y: event.clientY,
    });

    setShowKey(true);
    const stage = event.currentTarget.getBoundingClientRect();

const mouseX = event.clientX - stage.left;
const mouseY = event.clientY - stage.top;

const closestDoor = doors.find((door) => {
const doorX =
  (door.left / 100) * stage.width +
  (door.width / 100) * stage.width * (door.keyhole.x / 100);

const doorY =
  (30 / 100) * stage.height +
  (56 / 100) * stage.height * (door.keyhole.y / 100);

  const distance = Math.sqrt(
    (mouseX - doorX) ** 2 + (mouseY - doorY) ** 2
  );

  return distance < 50;
});
setIsNearDoor(closestDoor !== undefined);

setTargetDoor(closestDoor ? closestDoor.id : null);
  }}
  onMouseLeave={() => {
    setShowKey(false);
  }}
>

  <img
    src={doorsImg}
    alt="Seven doors of Palestine"
    className="gate-background"
  />

        <div className="gate-title">
          <span>✥</span>
          <h1>THARA</h1>
          <p>Seven doors one story</p>
        </div>
  {showKey && (
  <div
    className={`gate-key ${isNearDoor ? "near-door" : ""}`}
    style={{
      left: `${keyPosition.x}px`,
      top: `${keyPosition.y}px`,
    }}
  >
    <svg viewBox="0 0 50 50" width="45" height="45">
      <circle
        cx="15"
        cy="15"
        r="8"
        fill="none"
        stroke="#C9993F"
        strokeWidth="4"
      />

      <path
        d="M21 21 L42 42 M34 34 L39 29 M39 39 L44 34"
        fill="none"
        stroke="#C9993F"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  </div>
)}

        {doors.map((door) => (
          <Link
            key={door.id}
            to={door.link}
        onClick={(e) => {
  e.preventDefault();

  setOpenDoor(door.id);

  setTimeout(() => {
    window.location.href = door.link;
  }, 1000);
}}
            className={`gate-door ${
              openDoor === door.id ? "is-opening" : ""
            }`}
            style={{
              left: `${door.left}%`,
              width: `${door.width}%`,
            }}
            

            
          >
            <div className="gate-behind"></div>
<span
  className="gate-city-name"
  style={{
    left: `${door.label.x}%`,
    top: `${door.label.y}%`,
  }}
>
  {door.city}
</span>

            {door.double ? (
              <>
                <div className="gate-leaf leaf-left"></div>
                <div className="gate-leaf leaf-right"></div>
              </>
            ) : (
              <div className="gate-leaf leaf-left"></div>
            )}

            <div className="gate-glow"></div>
<div
  className={`gate-keyhole ${
    targetDoor === door.id ? "is-active" : ""
  }`}
  style={{
    left: `${door.keyhole.x}%`,
    top: `${door.keyhole.y}%`,
  }}
></div>
          </Link>
        ))}

      </div>
    </main>
  );
}

export default GatesScene;

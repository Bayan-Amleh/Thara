
import { useState } from "react";
import { Link } from "react-router-dom";
import doorsImg from "../assets/doors.jpg";
import "./gates.css";

const doors = [
  { id: 1, left: 2.7, width: 10.8, city: "Gaza", link: "/gaza" },
  { id: 2, left: 16.7, width: 10.8, city: "Jericho", link: "/jericho" },
  { id: 3, left: 28.5, width: 10.8, city: "Ramallah", link: "/ramallah" },
  { id: 4, left: 40.3, width: 19.4, city: "Jerusalem", link: "/jerusalem", double: true },
  { id: 5, left: 59.7, width: 10.8, city: "Hebron", link: "/hebron" },
  { id: 6, left: 72.6, width: 10.8, city: "Bethlehem", link: "/bethlehem" },
  { id: 7, left: 86.6, width: 10.8, city: "Nablus", link: "/nablus" },
];

function GatesScene() {
  const [openDoor, setOpenDoor] = useState(null);

  return (
    <main className="gate-scene">

     <div className="gate-stage">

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

            {door.double ? (
              <>
                <div className="gate-leaf leaf-left"></div>
                <div className="gate-leaf leaf-right"></div>
              </>
            ) : (
              <div className="gate-leaf leaf-left"></div>
            )}

            <div className="gate-glow"></div>

          </Link>
        ))}

      </div>
    </main>
  );
}

export default GatesScene;

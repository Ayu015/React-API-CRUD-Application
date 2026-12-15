import { Link } from "react-router";
import style from "./header.module.css"

export default function NavBar() {
  return (
    <div className={style.header}>
      <div
        // style={{
        //   width: " 100%",
        //   height: "75px",
        //   backgroundColor: "#1e293b",

        //   display: "flex",
        //   justifyContent: "space-between",
        //   alignItems: " center",

        //   padding: "0 50px",
        //   boxSizing: "border-box",
        //   hover: {
        //     color: "#38bdf8",

        //   },
        //   gap: "12px"
        // }}
      >
        <Link className={style.Link} to="/"><img src="https://udteschool.com/wp-content/uploads/2026/01/cropped-UDT-eSchool-Logo-PNG-80x75.png" alt="image" /></Link>
      </div>
      <div>
        <ul className={style.ul}>
          <li ><Link className={style.Link} to="/home">Home</Link></li>
          <li><Link className={style.Link} to="/about">About</Link></li>
          <li><Link className={style.Link} to="/heading">Heading</Link></li>
          <li><Link className={style.Link} to="/user">User </Link></li>
          <li><Link className={style.Link} to="/user/Login">Login.</Link></li>
        </ul>
      </div>
    </div>
  );
}

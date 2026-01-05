// import React from "react";
// import styles from "../Header/Header.module.css";
// import { NavLink } from "react-router-dom";
// import image from "./img/nova.png";
// import { IoSearch } from "react-icons/io5";
// import { TiShoppingCart } from "react-icons/ti";

// function Header() {
//   return (
//     <div>
//       <div className={styles.header}>
//         <div className={styles.nav}>
//           <img height={"100px"} width={"250px"} src={image} />
//           <input
//             type="text"
//             placeholder="Search Products..."
//             style={{
//               width: "400px",
//               height: "35px",
//               marginTop: "10px",
//               border: "1px solid black",
//               paddingLeft: "20px",
//             }}
//           />
//           <button>
//             <IoSearch
//               size={31}
//               style={{
//                 color: "#333",
//                 cursor: "pointer",
//                 border: "none",
//                 backgroundColor: "white",
//               }}
//             />
//           </button>

//           <NavLink
//             to="/"
//             style={({ isActive }) => ({
//               color: isActive ? "darkblue" : "black",
//               margin: "60px",
//               marginLeft: "5%",
//             })}
//           >
//             HOME
//           </NavLink>
//           <NavLink
//             to="/products"
//             style={({ isActive }) => ({
//               color: isActive ? "darkblue" : "black",
//               margin: "60px",
//             })}
//           >
//             PRODUCTS
//           </NavLink>
//           <NavLink
//             to="/about"
//             style={({ isActive }) => ({
//               color: isActive ? "darkblue" : "black",
//               margin: "60px",
//             })}
//           >
       
//             ABOUT
//           </NavLink>
//           <NavLink
//             to="/contact"
//             style={({ isActive }) => ({
//               color: isActive ? "darkblue" : "black",
//               margin: "60px",
//             })}
//           >
//             CONTACT
//           </NavLink>
//           <NavLink
//             to="/cart"
//             style={({ isActive }) => ({
//               color: isActive ? "darkblue" : "black",
//             })}
//           >
//             <TiShoppingCart size={25} />
//           </NavLink>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Header;





import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "./img/nova.png";
import { IoSearch } from "react-icons/io5";
import { TiShoppingCart } from "react-icons/ti";

function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>

        <img src={logo} alt="Nova Logo" className={styles.logo} />

        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search products..."
            className={styles.searchInput}
          />
          <button className={styles.searchBtn}>
            <IoSearch size={20} />
          </button>
        </div>

        <div className={styles.links}>
          <NavLink to="/" className={styles.link}>
           <b>HOME</b> 
          </NavLink>

          <NavLink to="/products" className={styles.link}>
            <b>PRODUCTS</b>
          </NavLink>

          <NavLink to="/about" className={styles.link}>
            <b>ABOUT</b>
          </NavLink>

          <NavLink to="/contact" className={styles.link}>
            <b>CONTACT</b>
          </NavLink>

          <NavLink to="/cart" className={styles.cart}>
            <TiShoppingCart size={24} />
          </NavLink>
        </div>

      </nav>
    </header>
  );
}

export default Header;

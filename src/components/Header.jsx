import { Link } from "react-router-dom";
import "./Header.css";


function Header() {
  return (
    <header className="header">
     
        <h1>Batcheet</h1>
     

      <nav>
        <Link to="/">Home</Link>
         <Link to="/apple">Apple</Link>  
        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/about">About</Link>
        
      </nav>
    </header>
  );
}

export default Header;

import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <Link to="/">Accueil</Link>
            <Link to="/about">About</Link>
            <Link to="/article">Article</Link>
        </nav>
    );
}

export default Navbar;
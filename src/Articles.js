import { Link } from "react-router-dom";

function Articles() {
    return (
        <div>
            <p>Liste des articles :</p>
            <Link to="/article/1">Plus de détails, article 1</Link>
            <br />
            <Link to="/article/2">Plus de détails, article 2</Link>
        </div>
    );
}

export default Articles;
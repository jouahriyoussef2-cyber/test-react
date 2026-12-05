import { useNavigate } from "react-router-dom";

function About() {
    const navigate = useNavigate();

    const retour = () => {
        navigate("/");
    }

    return (
        <button onClick={retour}>
            retourner
        </button>
    );
}

export default About;
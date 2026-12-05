import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ArticlesDetail(){
    const {id} =useParams();
    const navigate = useNavigate();
    const [articleTitle,setarticleTitle] = useState("");

    useEffect(()=>{
    const verifertitre=setTimeout(()=>{
        if(id==='1'){
            setarticleTitle("Titre du premier article")
        }else{
            setarticleTitle("Titre du deuxième article")
        }
    },500);
    },[id]);
    const handleDeleteAndRedirect=()=>{

        navigate("/article");
        console.log("Article supprimé !");
        
    }

    return(<div>
        <p>Détails de l'article #{id}</p>
        <p>{articleTitle} </p>
        <button onClick={handleDeleteAndRedirect}>Supprimer l'Article</button>
    </div>)
}
export default ArticlesDetail;
import React, {useContext} from "react";
import { ApiContext } from "../contexts/ApiContext";
//ez a file jelenít meg egyetlen darab receptet
//ha másik táblából kell adat, akkor tabla.oszlop
const SorRecept = ({recept }) => {
    const {torolAdat} = useContext(ApiContext);

    return (
        <tr>
            <td>{recept.nev}</td>
            <td>{recept.kategoria.nev}</td> 
            <td><img src={recept.kep_eleresi_ut} alt={recept.leiras}></img></td>
            <td>{recept.leiras}</td>
            <td><button className="btn btn-danger btn-sm" onClick={()=> torolAdat(recept.id)}>❌</button></td>
        </tr>

    )
}

export default SorRecept;
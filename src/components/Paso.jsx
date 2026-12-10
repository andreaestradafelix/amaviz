
import { pasos } from "../data/pasos";

export default function Paso({num, paso, descripcion}) {

    return(
        <div className="paso-card">
            <span className="paso-num">{num}</span>
            <h3 className="paso-nombre">{paso}</h3>
            <p className="paso-descripcion">{descripcion}</p>
        </div>
    )
  

}
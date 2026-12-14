
export default function Paso({ num, paso, descripcion }) {

    return (


        <div className="paso">
            <div className="paso-header">
                <span className="paso-num">{num}.</span>
                <h3 className="paso-nombre">{paso}</h3>
            </div>
            <p className="paso-descripcion">{descripcion}</p>
        </div>


    )


}
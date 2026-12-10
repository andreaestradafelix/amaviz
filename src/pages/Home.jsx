import Paso from "../components/Paso"
import { pasos } from "../data/pasos"

export default function Home() {
    return (
        <section className="amaviz-home" id="home">

            {/*Bienvenida*/}
            <div className="amaviz-home-text">
                <p className="welcome-text">Bienvenido a Amaviz</p>
                <p className="paragraph-text">En nuestro spa encontrarás un espacio diseñado para tu bienestar, donde cada tratamiento está pensado para ayudarte a relajarte, renovar tu energía y cuidar tu piel en un ambiente de tranquilidad y armonía.</p>
                <p className="descarga-tarjeta">Descarga nuestra tarjeta de lealtal <u>aquí.</u></p>
            </div>


            {/*Imagen */}

            {/*Evaluación*/}
            <div className="amaviz-evaluar">

                <div className="evaluar-section">
                    <h2 className="evaluar-titulo">it's time to enter your glow era!</h2>
                    <h3 className="evaluar-subtitulo">evaluamos tu piel</h3>
                </div>




            </div>



        </section>

    )
}
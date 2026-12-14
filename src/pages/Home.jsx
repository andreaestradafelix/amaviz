import Paso from "../components/Paso"
import { pasos } from "../data/pasos"
import '../styles/home.css'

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
            <div className="amaviz-imagen">

            </div>

            {/*Evaluación*/}
            <div className="amaviz-evaluar">

                <div className="evaluar-section">
                    <p className="evaluar-titulo">it's time to enter your glow era!</p>
                    <p className="evaluar-subtitulo">evaluamos tu piel</p>
                </div>

                <div className="pasos-section">
                    {pasos.map((item) => (
                        <Paso
                            key={item.id}
                            num={item.num}
                            paso={item.paso}
                            descripcion={item.descripcion}
                        />
                    ))}
                </div>
            </div>

            {/*Carrusel de fotos*/}
            <div className="amaviz-carrusel">

            </div>

            {/*Ubicación y horario*/}
            <div className="amaviz-info">
                <div className="ubi-horario-section">
                    <p className="ubi-horario">UBICACIÓN & HORARIO</p>
                    <p className="ubi-horario-title">Amaviz Cosmetología</p>
                    <p className="info">Calle Talamante 401 Navojoa, Sonora. <br />
                        Lunes - Viernes: 10am - 7pm<br />
                        Sábado: 10am - 5pm<br />
                        Domingos: Cerrado</p>
                </div>
                <div className="amaviz-img-lugar">
                    {/*Imagen de Amaviz*/}
                    <img></img>
                </div>

            </div>

            {/*Marcas*/}
            <div className="amaviz-marcas">
                <p className="brands-texts">Concoce las marcas con las que trabajamos</p>
                <img className="marcas-img" src="src/assets/imagenes/ainhoa.png" alt="ainhoa"/>
                <img className="marcas-img" src="src/assets/imagenes/celluma.png" alt="celluma"/>
                <img className="marcas-img" src="src/assets/imagenes/germaine.png" alt="germanie"/>
            </div>



        </section>

    )
}
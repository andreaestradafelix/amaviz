import { useState } from "react";
import { menucorporal } from "../data/corporal";
import '../styles/corporal.css';

export default function Corporal() {

    const [activeId, setActiveId] = useState(null);
    const handleToggle = (id) => {
        setActiveId(activeId === id ? null : id);
    }
    const cel = "526424829988"

    return (
        <section className="amaviz-corporal" id="corporal">

            <header className='header-corporal'>
                <h1 className='corporal-title'>Corporal</h1>
                <p className='corporal-description'>Consiente tu cuerpo con tratamientos especializados que te
                    ayudan a cuidar tu piel, mejorar su apariencia y disfrutar de un momento de bienestar.</p>
            </header>

            <div className="corporal-list">
                {menucorporal.map((corporal) => {
                    const isOpen = activeId === corporal.id;
                    const mensaje = `¡Hola! me interesa agendar una cita para el tratamiento ${corporal.nombre}. Me podrían dar información sobre disponibilidad.`;
                    const whatsappUrl = `https://wa.me/${cel}?text=${encodeURIComponent(mensaje)}`;

                    return (

                        <article className={`corporal-item ${isOpen ? "open" : ""}`}
                            key={corporal.id}>

                            <button className="corporal-toggle"
                                onClick={() => handleToggle(corporal.id)}
                                aria-expanded={isOpen}>

                                <span className="corporal-name">{corporal.nombre}</span>
                                <span className="corporal-icon">{isOpen ? "-" : "+"}</span>
                            </button>

                            {isOpen && (
                                <div className="corporal-content">
                                    <p className="corporal-text">{corporal.descripcion}</p>
                                    <a href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="corporal-booking">Agendar</a>
                                </div>
                            )}

                        </article>

                    );

                })}
            </div>


        </section>
    )
}
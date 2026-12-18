import { useState } from "react";
import { menulaser } from "../data/laserIndividual";
import "../styles/laserindividual.css";

export default function DepilacionLaser() {

    // Controla qué tamaño está abierto
    const [activeId, setActiveId] = useState(null);

    // Controla qué paquete está seleccionado
    const [activePackage, setActivePackage] = useState("x3");

    const handleToggle = (id) => {

        setActiveId(activeId === id ? null : id);

        // Al abrir otro tamaño, comienza con x3
        if (activeId !== id) {
            setActivePackage("x3");
        }

    };

    const cel = "526424829988";

    return (

        <section className="amaviz-laser" id="laser">

            <header className="header-laser">

                <h1 className="laser-title">
                    Láser / Individual / Paquetes
                </h1>

                <p className="laser-description">
                    Disfruta una piel suave y libre de vello con nuestros
                    tratamientos de depilación láser, diseñados para reducir
                    el crecimiento del vello de forma progresiva.
                </p>

            </header>


            <div className="laser-list">

                {menulaser.map((laser) => {

                    const isOpen = activeId === laser.id;

                    // Obtener el paquete seleccionado
                    const paqueteActual = laser.paquetes.find(
                        (paquete) => paquete.id === activePackage
                    );

                    // Mensaje de WhatsApp
                    const mensaje = `¡Hola! Me interesa agendar depilación láser.

                    Zona: ${laser.nombre}
                    Paquete: ${paqueteActual.sesiones} sesiones
                    Precio por pago: ${paqueteActual.precio.toLocaleString("es-MX")}`;

                    const whatsappUrl = `https://wa.me/${cel}?text=${encodeURIComponent(mensaje)}`;


                    return (

                        <article
                            className={`laser-item ${isOpen ? "open" : ""}`}
                            key={laser.id}
                        >

                            {/* BOTÓN DEL TAMAÑO */}

                            <button
                                className="laser-toggle"
                                onClick={() => handleToggle(laser.id)}
                                aria-expanded={isOpen}
                            >

                                <span className="laser-name">
                                    {laser.nombre}
                                </span>

                                <span className="laser-icon">
                                    {isOpen ? "-" : "+"}
                                </span>

                            </button>


                            {/* CONTENIDO DESPLEGABLE */}

                            {isOpen && (

                                <div className="laser-content">

                                    <p className="laser-text">
                                        {laser.descripcion}
                                    </p>


                                    {/* BOTONES DE PAQUETES */}

                                    <div className="laser-packages">

                                        {laser.paquetes.map((paquete) => (

                                            <button
                                                key={paquete.id}
                                                className={`laser-package ${
                                                    activePackage === paquete.id
                                                        ? "selected"
                                                        : ""
                                                }`}
                                                onClick={() =>
                                                    setActivePackage(paquete.id)
                                                }
                                            >
                                                {paquete.id}

                                            </button>

                                        ))}

                                    </div>


                                    {/* PRECIO DEL PAQUETE */}

                                    <div className="laser-details">

                                        <div className="laser-price">

                                            <p>
                                                <strong>
                                                    ${paqueteActual.precio.toLocaleString(
                                                        "es-MX",
                                                        {
                                                            minimumFractionDigits: 2
                                                        }
                                                    )}
                                                </strong>

                                                {" "}por pago
                                            </p>

                                            <span>
                                                Paquete de {paqueteActual.sesiones} sesiones
                                                en {paqueteActual.pagos} pagos
                                            </span>

                                        </div>


                                        {/* BOTÓN AGENDAR */}

                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="laser-booking"
                                        >
                                            AGENDAR
                                        </a>

                                    </div>

                                </div>

                            )}

                        </article>

                    );

                })}

            </div>

        </section>

    );

}
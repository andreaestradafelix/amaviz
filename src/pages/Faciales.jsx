import { useState } from 'react';
import { menufaciales } from '../data/faciales';
import '../styles/faciales.css';

export default function Faciales() {

    const [activeId, setActiveId] = useState(null);
    const handleToggle = (id) => {
        setActiveId(activeId === id ? null : id);
    }
    const cel = "526424829988"

    return (
        <section className="amaviz-faciales" id="faciales">

            <header className='header-faciales'>
                <h1 className='faciales-title'>faciales</h1>
                <p className='faciales-description'>Cada facial es personalizado
                    según tu tipo de piel y sus necesidades, <br />
                    para brindarte el mejor cuidado y resultados visibles.</p>
            </header>

            <div className="faciales-list">
                {menufaciales.map((facial) => {
                    const isOpen = activeId === facial.id;
                    const mensaje = `¡Hola! me interesa agendar una cita para el tratamiento ${facial.nombre}. Me podrían dar información sobre disponibilidad.`;
                    const whatsappUrl = `https://wa.me/${cel}?text=${encodeURIComponent(mensaje)}`;

                    return (

                        <article className={`facial-item ${isOpen ? "open" : ""}`}
                            key={facial.id}>

                            <button className="facial-toggle"
                                onClick={() => handleToggle(facial.id)}
                                aria-expanded={isOpen}>

                                <span className='facial-name'>{facial.nombre}</span>

                                {facial.deluxe && (<span className="facial-badge">Deluxe</span>)}

                                <span className='facial-icon'>{isOpen ? "-" : "+"}</span>
                            </button>

                            {isOpen && (
                                <div className='facial-content'>
                                    <p className='facial-text'>{facial.descripcion}</p>
                                    <a href={whatsappUrl}
                                        target='_blank'
                                        rel="noopener noreferrer"
                                        className="facial-booking">Agendar</a>
                                </div>
                            )}

                        </article>

                    );
                })}

            </div>

        </section>
    )
}
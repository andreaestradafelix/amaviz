
import { Link } from "react-router-dom";
import { services } from "../data/services";
import '../styles/services.css';


export default function Services() {

    return (
        <section className="amaviz-services" id="services">

            <header className="services-header">
                <h1 className="services-title">servicios</h1>
                <p className="services-description"> Explora nuestros servicios, diseñados especialmente para ti</p>
            </header>

            {/*<div className="services-list">
                {services.map((service) => (
                    <div className="service-item" key={service.id}>
                        <img className="service-img" src={service.img} alt={service.type} />
                        {service.type === "faciales" || service.type == "láser" || service.type === "corporal" ? (
                            <Link to={service.ulr} className="services-btn">{service.type}</Link>

                        ) : (
                            <button className="services-btn">{service.type}</button>
                        )}
                    </div>
                ))}

            </div>*/}


            <div className="services-list">
                {services.map((service) => (
                    <Link
                        to={service.ulr}
                        className="service-item"
                        key={service.id}
                    >
                        <img
                            className="service-img"
                            src={service.img}
                            alt={service.type}
                        />

                        <span className="services-btn">
                            {service.type}
                        </span>
                    </Link>
                ))}
            </div>


        </section>
    )

}
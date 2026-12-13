import aboutImage from "../../images/about-car.jpg";
import "./About.css"

function About() {
    return (
        <section className={"about"}>
            <div className={"about__info"}>
                <h2 className={"about__title"}>About Car Technical Information</h2>
                <p className={"about__manager"}>
                    Manager: <span>Habib Julio</span>
                </p>
                <p className={"about__text"}>
                    Car Technical Information is a project created to make car engineering
                    easy to understand. Here you can find clear technical data about
                    vehicles: engine, power, torque, fuel economy, transmission,
                    brakes, suspension and safety systems.
                </p>
                <p className={"about__text"}>
                    Our goal is to help students, drivers and car lovers compare cars
                    with real specs, not just photos. All the information is organized
                    in a simple way, so you can learn how a car really works.
                </p>
            </div>

            <div className={"about__image-wrap"}>
                <img
                    className={"about__image"}
                    src={aboutImage}
                    alt="Blue car with technical breakdown - engine, speedometer and gears"
                />
            </div>
        </section>
    );
}

export default About;
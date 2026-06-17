import type { IAbout } from "../../domain/resume.types";

export default function SectionAbout({ about }: { about: IAbout }) {

    return (
        <section id="about" className="hero">
            <img className="avatar" src={about.avatar} alt={about.name} />

            <div>
                <h1>{about.name}</h1>
                <p className="meta">{about.title}</p>

                <h2><i className="fa-solid fa-user"></i> 个人简介</h2>
                <p>{about.description}</p>

                <p><i className="fa-solid fa-envelope"></i> {about.email}</p>
                <p><i className="fa-brands fa-github"></i> {about.github}</p>
                <p><i className="fa-solid fa-phone"></i> {about.phone}</p>
            </div>


        </section>
    );
}

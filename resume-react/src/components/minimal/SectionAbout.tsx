import { resumeData } from "../../data/resume";

export default function SectionAbout() {
    const about = resumeData.about;

    return (
        <section id="about" className="hero">
            <img className="avatar" src="/assets/icons/avatar.png" alt="头像" />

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
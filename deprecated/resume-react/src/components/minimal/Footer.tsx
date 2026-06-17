// import { useContext } from "react";
import { resumeData } from "../../data";

export default function Footer() {
    const footer = resumeData.footer;

    return (
        <div className="footer"> {footer.description}</div>

    );
}
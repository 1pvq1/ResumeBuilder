import CertificateCard from "./CertificateCard";
import { resumeData } from "../../data/resume";

export default function SectionCertificates() {
  return (
    <section id="certs">
      <h2>
        <i className="fa-solid fa-certificate"></i> 证书
      </h2>


      <div className="cert-grid">

      {resumeData.certificates.map((p) => (
        <CertificateCard key={p.name} {...p} />
      ))}

      </div>

      
    </section>
  );
}
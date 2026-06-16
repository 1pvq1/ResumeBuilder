import CertificateCard from "./CertificateCard";
import type { ICertificate } from "../../domain/resume.types";

export default function SectionCertificates({ certificates }: { certificates: ICertificate[] }) {
  return (
    <section id="certs">
      <h2>
        <i className="fa-solid fa-certificate"></i> 证书
      </h2>


      <div className="cert-grid">

      {certificates.map((p) => (
        <CertificateCard
          key={p.name}
          name={p.name}
          org={p.org ?? ""}
          time={p.time ?? ""}
          img={p.img}
          id={p.id}
        />
      ))}

      </div>

      
    </section>
  );
}

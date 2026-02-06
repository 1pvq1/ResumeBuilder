interface CertificateCardProps {
  name: string;
  org: string;
  time: string;
  img: string;
  id?: string;
}

export default function CertificateCard({
  name,
  org,
  time,
  img,
  id,
}: CertificateCardProps) {
  return (
    <div className="cert-item">
      <img src={img} alt={name} className="cert-img" />

      <h3>{name}</h3>
      <p className="meta">{org}｜{time}</p>
      {id && <p>证书编号：{id}</p>}
    </div>
  );
}
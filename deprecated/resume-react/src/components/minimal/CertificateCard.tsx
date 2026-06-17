interface CertificateCardProps {
  name: string;
  id?: string;
  org?: string;
  time?: string;
  img?: string;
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
      <img src={img ?? "/assets/icons/avatar.png"} alt={name} className="cert-img" />

      <h3>{name}</h3>
      <p className="meta">{org ?? ""}{org || time ? '｜' : ''}{time ?? ""}</p>
      {id && <p>证书编号：{id}</p>}
    </div>
  );
}
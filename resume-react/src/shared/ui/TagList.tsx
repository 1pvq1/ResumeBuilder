export default function TagList({ items }: { items: string[] }) {
  return (
    <ul className="c-tag-list">
      {items.map((item) => (
        <li key={item} className="c-tag">
          {item}
        </li>
      ))}
    </ul>
  );
}

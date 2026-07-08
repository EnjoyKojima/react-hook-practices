export default function Item({ name, isPacked }: { name: string; isPacked: boolean }) {
  return <li className="item">{isPacked ? <del>✅ {name}</del> : name}</li>;
}

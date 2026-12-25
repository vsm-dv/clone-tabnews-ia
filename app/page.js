const numbers = ['VINTE', 'OITENTA', 'DUZENTOS', 'NOVECENTOS'];

export default function Home() {
  return (
    <main aria-label="Números">
      {numbers.map((number) => (
        <span key={number}>{number}</span>
      ))}
    </main>
  );
}

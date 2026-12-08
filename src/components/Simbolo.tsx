type Props = { className?: string; tinta?: string; ouro?: string };

// Símbolo da marca: "A" com a linha dourada subindo. Geometria igual a marca/final.
export default function Simbolo({ className, tinta = "currentColor", ouro = "#C9A36B" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill={tinta}>
        <polygon points="45.2,10 52.6,10 81.2,87.2 69.8,87.2" />
        <polygon points="46.6,11.2 48.6,15.6 22.4,87.2 19.8,87.2" />
        <polygon points="12.5,86.4 29.5,86.4 29.5,89 12.5,89" />
        <polygon points="65.5,86.4 89.5,86.4 89.5,89 65.5,89" />
        <polygon points="44,10 53.6,10 53.6,11.4 44,11.4" />
      </g>
      <line x1="24" y1="70" x2="93" y2="33" stroke={ouro} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx="93" cy="33" r="3.6" fill={ouro} />
    </svg>
  );
}

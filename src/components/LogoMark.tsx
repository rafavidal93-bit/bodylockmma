export default function LogoMark({ size = 42 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="183.15,134.44 134.44,183.15 65.56,183.15 16.85,134.44 16.85,65.56 65.56,16.85 134.44,16.85 183.15,65.56"
        stroke="#f3ebff"
        strokeWidth="8"
      />
      <text
        x="100"
        y="146"
        textAnchor="middle"
        fontFamily="Arial Black, Archivo Black, sans-serif"
        fontWeight="900"
        fontSize="118"
        fill="#9c81d6"
      >
        B
      </text>
      <text
        x="96"
        y="142"
        textAnchor="middle"
        fontFamily="Arial Black, Archivo Black, sans-serif"
        fontWeight="900"
        fontSize="118"
        fill="#f3ebff"
      >
        B
      </text>
    </svg>
  );
}

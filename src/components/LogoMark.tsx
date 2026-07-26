import Image from "next/image";

const ASPECT = 396 / 297;

export default function LogoMark({ size = 42 }: { size?: number }) {
  const width = Math.round(size * ASPECT);
  return (
    <Image
      src="/logo-mark.png"
      alt="Body Lock MMA"
      width={width}
      height={size}
      priority
      style={{ height: size, width: "auto", objectFit: "contain" }}
    />
  );
}

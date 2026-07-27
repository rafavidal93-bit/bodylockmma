import { getCharacterSrc, type CharacterGender } from "@/lib/characters";

export default function CharacterPortrait({
  name,
  gender,
  className = "",
}: {
  name: string;
  gender?: CharacterGender;
  className?: string;
}) {
  const src = getCharacterSrc(name, gender);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      className={`block h-full w-full object-cover object-top ${className}`}
      style={{ imageRendering: "pixelated" }}
    />
  );
}

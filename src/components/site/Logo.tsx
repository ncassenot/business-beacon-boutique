import logo from "@/assets/trishop-logo.svg.asset.json";

export function Logo({ onDark = false }: { onDark?: boolean }) {
  const img = (
    <img
      src={logo.url}
      alt="Tri Shop Informática"
      width={378}
      height={218}
      className={onDark ? "h-12 w-auto" : "h-12 w-auto md:h-14"}
    />
  );
  if (!onDark) return img;
  return <span className="inline-flex rounded-lg bg-paper px-4 py-3">{img}</span>;
}

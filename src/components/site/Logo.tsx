// O logotipo fica em public/trishop-logo.svg e é servido em /trishop-logo.svg:
// um URL interno de assets do Lovable só resolve dentro da pré-visualização e
// quebra na hospedagem estática (Apache) do site.
const LOGO_SRC = `${import.meta.env.BASE_URL}trishop-logo.svg`;

export function Logo({ onDark = false }: { onDark?: boolean }) {
  const img = (
    <img
      src={LOGO_SRC}
      alt="Tri Shop Informática"
      width={378}
      height={218}
      className={onDark ? "h-12 w-auto" : "h-12 w-auto md:h-14"}
    />
  );
  if (!onDark) return img;
  return <span className="inline-flex rounded-lg bg-paper px-4 py-3">{img}</span>;
}

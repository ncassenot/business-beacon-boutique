export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="grid h-9 w-9 grid-cols-3 gap-[3px] rounded-md bg-primary p-[7px]"
      >
        <span className="rounded-[2px] bg-signal" />
        <span className="rounded-[2px] bg-primary-foreground/80" />
        <span className="rounded-[2px] bg-primary-foreground/80" />
        <span className="col-span-3 rounded-[2px] bg-primary-foreground/30" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${inverted ? "text-primary-foreground" : "text-foreground"}`}
        >
          TRI SHOP
        </span>
        <span
          className={`font-mono text-[0.62rem] tracking-[0.22em] uppercase ${inverted ? "text-primary-foreground/60" : "text-muted-foreground"}`}
        >
          Informática
        </span>
      </span>
    </span>
  );
}

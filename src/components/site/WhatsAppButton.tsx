import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Props = {
  label?: string | undefined;
  message?: string | undefined;
  size?: ButtonProps["size"];
  className?: string | undefined;
};

export function WhatsAppButton({
  label = "Chamar no WhatsApp",
  message,
  size = "xl",
  className,
}: Props) {
  return (
    <Button asChild variant="whatsapp" size={size} className={className}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {label}
      </a>
    </Button>
  );
}

export function WhatsAppFloating() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="animate-pulse-ring fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-whatsapp transition-transform hover:scale-105 sm:right-8 sm:bottom-8"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}

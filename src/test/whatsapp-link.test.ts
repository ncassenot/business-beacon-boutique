import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/lib/site";

describe("WhatsApp link", () => {
  it("opens a chat with (55) 3223-4101 including Brazil's country code", () => {
    expect(whatsappLink("Oi").startsWith("https://wa.me/555532234101?text=")).toBe(true);
  });
});

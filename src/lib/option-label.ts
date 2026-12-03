import type { Messages } from "@/i18n/messages";

export function displayOption(label: string, shop: Messages["shop"]) {
  switch (label) {
    case "CAD FILE":
      return shop.cadFile;
    case "PHYSICAL":
      return shop.physical;
    case "CAD + PHYSICAL":
      return shop.cadPhysical;
    case "STANDARD":
      return shop.standard;
    case "FREE":
      return shop.free;
    default:
      return label;
  }
}

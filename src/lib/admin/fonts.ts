"use client";

import { Font } from "@react-pdf/renderer";
import { ADMIN_ASSETS, ADMIN_FONTS } from "@/lib/admin/theme";

let registered = false;

/** Register self-hosted fonts once for @react-pdf/renderer (client-only). */
export function registerAdminFonts() {
  if (registered || typeof window === "undefined") return;

  Font.register({
    family: ADMIN_FONTS.body,
    fonts: [
      { src: ADMIN_ASSETS.fonts.poppinsRegular, fontWeight: 400 },
      { src: ADMIN_ASSETS.fonts.poppinsMedium, fontWeight: 500 },
      { src: ADMIN_ASSETS.fonts.poppinsSemiBold, fontWeight: 600 },
      { src: ADMIN_ASSETS.fonts.poppinsBold, fontWeight: 700 },
    ],
  });

  Font.register({
    family: ADMIN_FONTS.display,
    fonts: [
      { src: ADMIN_ASSETS.fonts.archivoExpandedBold, fontWeight: 700 },
      { src: ADMIN_ASSETS.fonts.archivoExpandedBlack, fontWeight: 900 },
    ],
  });

  // Prefer wrapping over aggressive hyphenation for legal/invoice copy.
  Font.registerHyphenationCallback((word) => [word]);

  registered = true;
}

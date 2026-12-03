/**
 * Centralized visual config for admin PDF documents.
 * Display headings use Archivo Expanded Black (closest match to the
 * heavy extended titles in /resources). Body text uses Poppins.
 */

export const ADMIN_COLORS = {
  cream: "#EFE6D6",
  black: "#000000",
  white: "#FFFFFF",
  ink: "#111111",
  muted: "#444444",
} as const;

export const ADMIN_FONTS = {
  body: "Poppins",
  display: "ArchivoExpanded",
} as const;

export const ADMIN_PAGE = {
  size: "A4" as const,
  /** A4 points */
  width: 595.28,
  height: 841.89,
  marginX: 40,
  marginTop: 36,
  marginBottom: 48,
  footerBarHeight: 28,
};

export const ADMIN_ASSETS = {
  logo: "/admin-assets/devity-logo.png",
  fonts: {
    poppinsRegular: "/admin-assets/fonts/Poppins-Regular.ttf",
    poppinsMedium: "/admin-assets/fonts/Poppins-Medium.ttf",
    poppinsSemiBold: "/admin-assets/fonts/Poppins-SemiBold.ttf",
    poppinsBold: "/admin-assets/fonts/Poppins-Bold.ttf",
    archivoExpandedBold: "/admin-assets/fonts/ArchivoExpanded-Bold.ttf",
    archivoExpandedBlack: "/admin-assets/fonts/ArchivoExpanded-Black.ttf",
  },
} as const;

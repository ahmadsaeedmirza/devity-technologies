"use client";

import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import {
  calcInvoiceTotal,
  formatMoney,
} from "@/lib/admin/invoice-defaults";
import type { InvoiceData } from "@/lib/admin/types";
import {
  ADMIN_ASSETS,
  ADMIN_COLORS,
  ADMIN_FONTS,
  ADMIN_PAGE,
} from "@/lib/admin/theme";
import { registerAdminFonts } from "@/lib/admin/fonts";

registerAdminFonts();

const HEADER_HEIGHT = 78;

const styles = StyleSheet.create({
  page: {
    backgroundColor: ADMIN_COLORS.cream,
    color: ADMIN_COLORS.black,
    fontFamily: ADMIN_FONTS.body,
    fontSize: 9,
    paddingTop: ADMIN_PAGE.marginTop + HEADER_HEIGHT,
    paddingHorizontal: ADMIN_PAGE.marginX,
    paddingBottom: ADMIN_PAGE.marginBottom + 8,
  },
  fixedHeader: {
    position: "absolute",
    top: ADMIN_PAGE.marginTop,
    left: ADMIN_PAGE.marginX,
    right: ADMIN_PAGE.marginX,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  logo: {
    width: 150,
    height: 48,
    objectFit: "contain",
  },
  titleBlock: {
    alignItems: "flex-end",
  },
  title: {
    fontFamily: ADMIN_FONTS.display,
    fontWeight: 900,
    fontSize: 28,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  metaText: {
    marginTop: 4,
    fontSize: 8,
    color: ADMIN_COLORS.muted,
    textAlign: "right",
  },
  rule: {
    borderBottomWidth: 1.2,
    borderBottomColor: ADMIN_COLORS.black,
  },
  parties: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 18,
  },
  partyCol: {
    width: "46%",
  },
  partyLabel: {
    fontFamily: ADMIN_FONTS.body,
    fontWeight: 700,
    fontSize: 9,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  partyLine: {
    fontSize: 9,
    lineHeight: 1.45,
    marginBottom: 1,
  },
  partyStrong: {
    fontWeight: 700,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: ADMIN_COLORS.black,
    color: ADMIN_COLORS.white,
  },
  thDesc: {
    width: "52%",
    paddingVertical: 7,
    paddingHorizontal: 8,
    fontWeight: 700,
    fontSize: 8,
    textTransform: "uppercase",
    letterSpacing: 0.4,
  },
  thQty: {
    width: "24%",
    paddingVertical: 7,
    paddingHorizontal: 6,
    fontWeight: 700,
    fontSize: 8,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    textAlign: "center",
    borderLeftWidth: 1,
    borderLeftColor: ADMIN_COLORS.white,
  },
  thPrice: {
    width: "24%",
    paddingVertical: 7,
    paddingHorizontal: 6,
    fontWeight: 700,
    fontSize: 8,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    textAlign: "center",
    borderLeftWidth: 1,
    borderLeftColor: ADMIN_COLORS.white,
  },
  row: {
    flexDirection: "row",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: ADMIN_COLORS.black,
    minHeight: 42,
  },
  tdDesc: {
    width: "52%",
    paddingVertical: 8,
    paddingHorizontal: 8,
    justifyContent: "center",
  },
  itemTitle: {
    fontWeight: 700,
    fontSize: 9,
    textTransform: "uppercase",
    marginBottom: 2,
  },
  itemDesc: {
    fontSize: 8,
    color: ADMIN_COLORS.ink,
  },
  tdQty: {
    width: "24%",
    paddingVertical: 8,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    borderLeftWidth: 1,
    borderLeftColor: ADMIN_COLORS.black,
  },
  tdPrice: {
    width: "24%",
    paddingVertical: 8,
    paddingHorizontal: 6,
    justifyContent: "center",
    alignItems: "center",
    borderLeftWidth: 1,
    borderLeftColor: ADMIN_COLORS.black,
  },
  cellText: {
    fontWeight: 700,
    fontSize: 8,
    textTransform: "uppercase",
    textAlign: "center",
  },
  totalRow: {
    flexDirection: "row",
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: ADMIN_COLORS.black,
  },
  totalSpacer: {
    width: "52%",
  },
  totalLabel: {
    width: "24%",
    backgroundColor: ADMIN_COLORS.black,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  totalLabelText: {
    color: ADMIN_COLORS.white,
    fontWeight: 700,
    fontSize: 9,
    textTransform: "uppercase",
  },
  totalValue: {
    width: "24%",
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
    borderLeftWidth: 1,
    borderLeftColor: ADMIN_COLORS.black,
  },
  totalValueText: {
    fontWeight: 700,
    fontSize: 9,
    textTransform: "uppercase",
  },
  midRule: {
    borderBottomWidth: 1.2,
    borderBottomColor: ADMIN_COLORS.black,
    marginTop: 22,
    marginBottom: 14,
  },
  payTitle: {
    fontWeight: 700,
    fontSize: 9,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  payItem: {
    flexDirection: "row",
    marginBottom: 4,
    paddingLeft: 4,
  },
  bullet: {
    width: 10,
    fontSize: 9,
  },
  payLabel: {
    fontWeight: 700,
    fontSize: 9,
    textTransform: "uppercase",
  },
  payDetail: {
    fontSize: 8,
    marginTop: 1,
    color: ADMIN_COLORS.ink,
  },
  agreementRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 28,
    gap: 16,
  },
  agreementTitle: {
    fontFamily: ADMIN_FONTS.display,
    fontWeight: 900,
    fontSize: 16,
    letterSpacing: 0.6,
    textTransform: "uppercase",
    width: "28%",
  },
  agreementText: {
    width: "68%",
    fontSize: 8,
    lineHeight: 1.45,
  },
  footerBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: ADMIN_PAGE.footerBarHeight,
    backgroundColor: ADMIN_COLORS.black,
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: {
    color: ADMIN_COLORS.white,
    fontSize: 8,
    letterSpacing: 0.3,
  },
});

function InvoiceHeader({ data }: { data: InvoiceData }) {
  return (
    <View style={styles.fixedHeader} fixed>
      <View style={styles.headerRow}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image */}
        <Image src={ADMIN_ASSETS.logo} style={styles.logo} />
        <View style={styles.titleBlock}>
          <Text style={styles.title}>INVOICE</Text>
          {data.invoiceDate ? (
            <Text style={styles.metaText}>Date: {data.invoiceDate}</Text>
          ) : null}
          {data.invoiceNumber ? (
            <Text style={styles.metaText}>No: {data.invoiceNumber}</Text>
          ) : null}
        </View>
      </View>
      <View style={styles.rule} />
    </View>
  );
}

function InvoiceFooter({ website }: { website: string }) {
  return (
    <View style={styles.footerBar} fixed>
      <Text style={styles.footerText}>{website}</Text>
    </View>
  );
}

export function InvoiceDocument({ data }: { data: InvoiceData }) {
  const total = calcInvoiceTotal(data);

  return (
    <Document
      title={`${data.billedToName || "Client"} Invoice`}
      author="Devity Technologies"
    >
      <Page size="A4" style={styles.page} wrap>
        <InvoiceHeader data={data} />

        <View style={styles.parties}>
          <View style={styles.partyCol}>
            <Text style={[styles.partyLine, styles.partyStrong]}>
              {data.providerName}
            </Text>
            <Text style={styles.partyLine}>{data.providerEmail}</Text>
            <Text style={styles.partyLine}>{data.providerPhone1}</Text>
            <Text style={styles.partyLine}>{data.providerPhone2}</Text>
          </View>
          <View style={styles.partyCol}>
            <Text style={styles.partyLabel}>Billed To:</Text>
            <Text style={[styles.partyLine, styles.partyStrong]}>
              {data.billedToName || "—"}
            </Text>
            <Text style={styles.partyLine}>{data.billedToBusiness}</Text>
            <Text style={styles.partyLine}>{data.billedToPhone}</Text>
          </View>
        </View>

        <View>
          <View style={styles.tableHeader} fixed>
            <Text style={styles.thDesc}>Item Description</Text>
            <Text style={styles.thQty}>Quantity</Text>
            <Text style={styles.thPrice}>Price</Text>
          </View>

          {data.lineItems.map((item) => (
            <View key={item.id} style={styles.row} wrap={false}>
              <View style={styles.tdDesc}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                {item.description ? (
                  <Text style={styles.itemDesc}>{item.description}</Text>
                ) : null}
              </View>
              <View style={styles.tdQty}>
                <Text style={styles.cellText}>{item.quantity}</Text>
              </View>
              <View style={styles.tdPrice}>
                <Text style={styles.cellText}>
                  {formatMoney(Number(item.price) || 0, data.currency)}
                </Text>
              </View>
            </View>
          ))}

          <View style={styles.totalRow} wrap={false}>
            <View style={styles.totalSpacer} />
            <View style={styles.totalLabel}>
              <Text style={styles.totalLabelText}>Total</Text>
            </View>
            <View style={styles.totalValue}>
              <Text style={styles.totalValueText}>
                {formatMoney(total, data.currency)}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.midRule} />

        <View wrap={false}>
          <Text style={styles.payTitle}>Payment will be accepted with:</Text>
          {data.paymentMethods.map((method) => (
            <View key={method.id} style={styles.payItem}>
              <Text style={styles.bullet}>•</Text>
              <View>
                <Text style={styles.payLabel}>{method.label}</Text>
                {method.detail ? (
                  <Text style={styles.payDetail}>{method.detail}</Text>
                ) : null}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.agreementRow} wrap={false}>
          <Text style={styles.agreementTitle}>Agreement</Text>
          <Text style={styles.agreementText}>{data.agreementFooter}</Text>
        </View>

        <InvoiceFooter website={data.website} />
      </Page>
    </Document>
  );
}

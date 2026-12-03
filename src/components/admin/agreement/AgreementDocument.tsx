"use client";

import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
} from "@react-pdf/renderer";
import type { AgreementData } from "@/lib/admin/types";
import {
  ADMIN_ASSETS,
  ADMIN_COLORS,
  ADMIN_FONTS,
  ADMIN_PAGE,
} from "@/lib/admin/theme";
import { registerAdminFonts } from "@/lib/admin/fonts";

registerAdminFonts();

const styles = StyleSheet.create({
  page: {
    backgroundColor: ADMIN_COLORS.cream,
    color: ADMIN_COLORS.black,
    fontFamily: ADMIN_FONTS.body,
    fontSize: 9.5,
    paddingTop: ADMIN_PAGE.marginTop,
    paddingHorizontal: ADMIN_PAGE.marginX,
    paddingBottom: ADMIN_PAGE.marginBottom + 10,
  },
  coverLogo: {
    width: 160,
    height: 52,
    objectFit: "contain",
    marginBottom: 36,
  },
  coverTitle: {
    fontFamily: ADMIN_FONTS.display,
    fontWeight: 900,
    fontSize: 34,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 18,
    lineHeight: 1.05,
  },
  coverIntro: {
    fontSize: 9.5,
    lineHeight: 1.55,
    marginBottom: 18,
    maxWidth: "92%",
  },
  rule: {
    borderBottomWidth: 1.1,
    borderBottomColor: ADMIN_COLORS.black,
    marginVertical: 16,
  },
  dateLine: {
    fontSize: 9.5,
    marginBottom: 18,
  },
  sectionLabel: {
    fontFamily: ADMIN_FONTS.display,
    fontWeight: 900,
    fontSize: 11,
    letterSpacing: 0.4,
    textTransform: "uppercase",
    marginBottom: 6,
    marginTop: 10,
  },
  bodyLine: {
    fontSize: 9.5,
    lineHeight: 1.45,
    marginBottom: 2,
  },
  footerMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  metaCol: {
    width: "46%",
  },
  metaColRight: {
    width: "46%",
    alignItems: "flex-start",
  },
  footerBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: ADMIN_PAGE.footerBarHeight,
    backgroundColor: ADMIN_COLORS.black,
  },
  pageLogoWrap: {
    position: "absolute",
    top: 28,
    right: ADMIN_PAGE.marginX,
    width: 130,
  },
  pageLogo: {
    width: 130,
    height: 42,
    objectFit: "contain",
  },
  clausePage: {
    backgroundColor: ADMIN_COLORS.cream,
    color: ADMIN_COLORS.black,
    fontFamily: ADMIN_FONTS.body,
    fontSize: 9.5,
    paddingTop: 78,
    paddingHorizontal: ADMIN_PAGE.marginX,
    paddingBottom: ADMIN_PAGE.marginBottom + 12,
  },
  clauseBlock: {
    marginBottom: 14,
  },
  clauseTitle: {
    fontFamily: ADMIN_FONTS.body,
    fontWeight: 700,
    fontSize: 10,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 6,
    paddingRight: 6,
  },
  bullet: {
    width: 12,
    fontSize: 9,
    marginTop: 1,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.2,
    lineHeight: 1.5,
  },
  boldLead: {
    fontWeight: 700,
  },
  signatures: {
    marginTop: 36,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  signCol: {
    width: "45%",
  },
  signHeader: {
    fontFamily: ADMIN_FONTS.display,
    fontWeight: 900,
    fontSize: 10,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    marginBottom: 28,
  },
  signLine: {
    borderBottomWidth: 1,
    borderBottomColor: ADMIN_COLORS.black,
    marginBottom: 6,
  },
  signLabel: {
    fontFamily: ADMIN_FONTS.display,
    fontWeight: 700,
    fontSize: 8,
    textAlign: "center",
    textTransform: "uppercase",
    marginBottom: 22,
  },
});

function FooterBar() {
  return <View style={styles.footerBar} fixed />;
}

function ClausePageLogo() {
  return (
    <View style={styles.pageLogoWrap} fixed>
      {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image */}
      <Image src={ADMIN_ASSETS.logo} style={styles.pageLogo} />
    </View>
  );
}

function renderFeeAndSchedule(data: AgreementData) {
  const feeLine = `Total Project Fee: ${data.totalFee ? `${data.totalFee} ${data.currency}` : `$[Amount] ${data.currency || "[Currency]"}`}`;
  const scheduleLines = data.paymentSchedule.map((row) => {
    const pct = row.percentage || "[Percentage]";
    const trigger = row.trigger || "";
    return `${row.label}: ${pct} ${trigger}`.trim();
  });

  return (
    <>
      <View style={styles.bulletRow} wrap={false}>
        <Text style={styles.bullet}>•</Text>
        <Text style={styles.bulletText}>
          <Text style={styles.boldLead}>Total Project Fee: </Text>
          {feeLine.replace(/^Total Project Fee:\s*/, "")}
        </Text>
      </View>
      <View style={styles.bulletRow}>
        <Text style={styles.bullet}>•</Text>
        <View style={{ flex: 1 }}>
          <Text style={[styles.bulletText, styles.boldLead]}>
            Payment Schedule:
          </Text>
          {scheduleLines.map((line, idx) => (
            <View key={idx} style={[styles.bulletRow, { marginTop: 3 }]}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>{line}</Text>
            </View>
          ))}
        </View>
      </View>
    </>
  );
}

function ClauseBody({
  title,
  paragraphs,
  data,
}: {
  title: string;
  paragraphs: string[];
  data: AgreementData;
}) {
  const isFees = /fees and payment/i.test(title);

  return (
    <View style={styles.clauseBlock} minPresenceAhead={48}>
      <Text style={styles.clauseTitle}>{title}</Text>
      {isFees ? renderFeeAndSchedule(data) : null}
      {paragraphs.map((para, idx) => (
        <View key={idx} style={styles.bulletRow} minPresenceAhead={28}>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.bulletText}>{para}</Text>
        </View>
      ))}
    </View>
  );
}

export function AgreementDocument({ data }: { data: AgreementData }) {
  const clientLabel = data.clientName?.trim() || "[CLIENT NAME]";
  const businessLabel = data.businessName?.trim() || "[BUSINESS NAME]";
  const buyerName = data.buyerName?.trim() || "[name]";
  const buyerBusiness = data.buyerBusiness?.trim() || "[business]";
  const buyerAddress = data.buyerAddress?.trim() || "[address]";
  const buyerPhone = data.buyerPhone?.trim() || "[phone]";
  const repName = data.clientRepresentativeName?.trim() || "[CLIENT REPRESENTATIVE NAME]";
  const repTitle = data.clientRepresentativeTitle?.trim() || "[TITLE]";

  return (
    <Document
      title={`${data.clientName || "Client"} Agreement`}
      author="Devity Technologies"
    >
      {/* Cover */}
      <Page size="A4" style={styles.page}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image */}
        <Image src={ADMIN_ASSETS.logo} style={styles.coverLogo} />
        <Text style={styles.coverTitle}>CLIENT{"\n"}AGREEMENT</Text>
        <Text style={styles.coverIntro}>{data.coverIntro}</Text>
        <View style={styles.rule} />
        <Text style={styles.dateLine}>
          This Client Agreement is entered into as of {data.agreementDate} and
          between:
        </Text>

        <Text style={styles.sectionLabel}>PROVIDER:</Text>
        <Text style={styles.bodyLine}>{data.providerName}</Text>
        <Text style={styles.bodyLine}>{data.providerEmail}</Text>
        <Text style={styles.bodyLine}>{data.providerPhone}</Text>

        <Text style={styles.sectionLabel}>BUYER:</Text>
        <Text style={styles.bodyLine}>{buyerName}</Text>
        <Text style={styles.bodyLine}>{buyerBusiness}</Text>
        <Text style={styles.bodyLine}>{buyerAddress}</Text>
        <Text style={styles.bodyLine}>{buyerPhone}</Text>

        <View style={styles.rule} />

        <View style={styles.footerMeta}>
          <View style={styles.metaCol}>
            <Text style={styles.sectionLabel}>CREATED BY:</Text>
            <Text style={styles.bodyLine}>{data.createdBy}</Text>
          </View>
          <View style={styles.metaColRight}>
            <Text style={styles.sectionLabel}>PREPARED FOR:</Text>
            <Text style={styles.bodyLine}>{clientLabel}</Text>
            <Text style={styles.bodyLine}>{businessLabel}</Text>
          </View>
        </View>

        <FooterBar />
      </Page>

      {/* Clauses + signatures (auto-flow across pages) */}
      <Page size="A4" style={styles.clausePage} wrap>
        <ClausePageLogo />

        {data.clauses.map((clause) => (
          <ClauseBody
            key={clause.id}
            title={clause.title}
            paragraphs={clause.paragraphs}
            data={data}
          />
        ))}

        <View style={styles.signatures} wrap={false} minPresenceAhead={120}>
          <View style={styles.signCol}>
            <Text style={styles.signHeader}>{data.providerSignatureLabel}</Text>
            <View style={styles.signLine} />
            <Text style={styles.signLabel}>{data.providerSignerTitle}</Text>
            <View style={styles.signLine} />
            <Text style={styles.signLabel}>DATE</Text>
          </View>
          <View style={styles.signCol}>
            <Text style={styles.signHeader}>FOR {clientLabel}:</Text>
            <View style={styles.signLine} />
            <Text style={styles.signLabel}>
              {repName}, {repTitle}
            </Text>
            <View style={styles.signLine} />
            <Text style={styles.signLabel}>DATE</Text>
          </View>
        </View>

        <FooterBar />
      </Page>
    </Document>
  );
}

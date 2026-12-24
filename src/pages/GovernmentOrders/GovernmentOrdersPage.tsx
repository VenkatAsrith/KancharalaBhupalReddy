import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
} from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { ResponsiveImage } from '../../components/common/ResponsiveImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { GoDocumentModal } from '../../components/development/GoDocumentModal';
import { GOVERNMENT_ORDERS, GovernmentOrder } from '../../data/governmentOrders';

export function GovernmentOrdersPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  const [activeGo, setActiveGo] = useState<GovernmentOrder | null>(null);
  const [activeGoPage, setActiveGoPage] = useState(0);

  const openGoModal = (order: GovernmentOrder, pageIdx = 0) => {
    setActiveGo(order);
    setActiveGoPage(pageIdx);
  };

  const goSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Official Telangana Government Orders (G.O.s) — Nalgonda Constituency',
    description:
      'Sanctioned Government Orders G.O.Rt.No.244 (10-08-2022) and G.O.Rt.No.762 (29-09-2023) for Nalgonda Municipality & Nalgonda PH Division works.',
    numberOfItems: GOVERNMENT_ORDERS.length,
    itemListElement: GOVERNMENT_ORDERS.map((order, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${order.goNumber} (${order.date}) — ${order.titleEn}`,
      url: `https://kancharlabhupalreddy.in${order.pdfUrl}`,
    })),
  };

  return (
    <>
      <SeoHead
        titleEn="Government Orders (G.O.s) — G.O.Rt.No.244 & G.O.Rt.No.762 | Kancharla Bhupal Reddy"
        titleTe="ప్రభుత్వ ఉత్తర్వులు (G.O.లు) — G.O.Rt.No.244 & G.O.Rt.No.762 | కంచర్ల భూపాల్ రెడ్డి"
        descriptionEn="Inspect official Telangana Government Orders G.O.Rt.No.244 (₹233.82 Crore Special Development Fund for Nalgonda Municipality) and G.O.Rt.No.762 (AMRUT 2.0 Package II Nalgonda & Khammam PH Divisions)."
        descriptionTe="నల్లగొండ మున్సిపాలిటీ ప్రత్యేక అభివృద్ధి నిధి (G.O.Rt.No.244) మరియు అమృత్ 2.0 (G.O.Rt.No.762) అధికారిక తెలంగాణ ప్రభుత్వ ఉత్తర్వుల ప్రతులు & PDFలు."
        keywordsEn="G.O.Rt.No.244 Nalgonda, G.O.Rt.No.762 AMRUT 2.0 Nalgonda, Nalgonda Government Orders GOs, Special Development Fund Nalgonda 233.82 Crore, Kalabharathi Udaya Samudram GO, Kancharla Bhupal Reddy GOs"
        keywordsTe="నల్లగొండ ప్రభుత్వ ఉత్తర్వులు, G.O.Rt.No.244 నల్లగొండ, G.O.Rt.No.762 అమృత్ 2.0, కంచర్ల భూపాల్ రెడ్డి జీవోలు"
        image="/images/documents/go-rt-no-244-page-1.jpg"
        path="/government-orders"
        structuredData={goSchema}
      />

      <section className="border-b border-border bg-background py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/development"
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTe ? 'అభివృద్ధి పనులకు తిరిగి వెళ్ళండి' : 'Back to Development Works'}</span>
          </Link>

          <div className="mt-4">
            <SectionHeader
              eyebrow={isTe ? 'అధికారిక ప్రభుత్వ ఆధారాలు' : 'Official Government Orders (G.O.s)'}
              title={
                isTe
                  ? 'ప్రభుత్వ ఉత్తర్వులు & పరిపాలనా అనుమతులు'
                  : 'Sanctioned Government Orders & Administrative Approvals'
              }
              subtitle={
                isTe
                  ? 'నల్లగొండ మున్సిపాలిటీ ప్రత్యేక అభివృద్ధి నిధి (G.O.Rt.No.244) మరియు అమృత్ 2.0 (G.O.Rt.No.762) అధికారిక ప్రభుత్వ ఉత్తర్వుల ప్రతులు. పేజీలపై క్లిక్ చేసి పూర్తి వివరాలు లేదా PDF చూడండి.'
                  : 'Official Government of Telangana orders (G.O.Rt.No.244 & G.O.Rt.No.762) documenting sanctioned works for Nalgonda. Click any G.O. page preview to inspect or open the original PDF.'
              }
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f5f5f5] py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
            {GOVERNMENT_ORDERS.map((order) => (
              <article
                key={order.id}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-white shadow-card"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-dark px-5 py-3.5 text-white sm:px-6">
                    <div className="flex items-center gap-2">
                      <FileCheck2 className="h-4 w-4 text-primary-tint" aria-hidden="true" />
                      <span className="font-serif text-base font-bold tracking-wide">
                        {order.goNumber}
                      </span>
                    </div>
                    <span className="rounded bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white">
                      {isTe ? `తేదీ: ${order.date}` : `Dated: ${order.date}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-12 sm:p-6">
                    <div className="sm:col-span-4">
                      <button
                        type="button"
                        onClick={() => openGoModal(order, 0)}
                        aria-label={`Preview ${order.goNumber} document`}
                        className="group relative block w-full overflow-hidden rounded border border-border bg-[#fafafa] p-1.5 text-left transition-colors hover:border-primary"
                      >
                        <div className="aspect-[3/4] w-full overflow-hidden rounded-sm bg-white">
                          <ResponsiveImage
                            src={order.pages[0].src}
                            fallbackSrc={order.pages[0].fallbackSrc}
                            srcSet={order.pages[0].srcSet}
                            sizes="(max-width: 640px) 80vw, 240px"
                            alt={`${order.goNumber} — Official Government Order Page 1`}
                            className="h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <span className="mt-2 flex items-center justify-between px-1 text-[11px] font-bold text-primary">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{isTe ? 'ప్రతి చూడండి' : 'View Pages'}</span>
                          </span>
                          <span className="text-muted">
                            {order.pages.length}{' '}
                            {order.pages.length > 1
                              ? isTe
                                ? 'పేజీలు'
                                : 'Pages'
                              : isTe
                                ? 'పేజీ'
                                : 'Page'}
                          </span>
                        </span>
                      </button>
                    </div>

                    <div className="flex min-w-0 flex-col justify-between sm:col-span-8">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-steel-dark">
                          {isTe ? order.departmentTe : order.departmentEn}
                        </p>
                        <h2 className="mt-1.5 font-serif text-lg font-normal leading-snug text-ink sm:text-xl">
                          {isTe ? order.titleTe : order.titleEn}
                        </h2>
                        <span className="mt-2.5 inline-block rounded bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                          {isTe ? order.sanctionBadgeTe : order.sanctionBadgeEn}
                        </span>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {isTe ? order.summaryTe : order.summaryEn}
                        </p>
                      </div>

                      <p className="mt-3 text-xs font-medium text-ink/75">
                        <strong>{isTe ? 'సంతకం:' : 'Issued By:'}</strong> {order.signatory}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-border bg-background px-5 py-4 sm:px-6">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-border uppercase tracking-wider text-muted">
                            <th className="pb-2 pr-3 font-bold">#</th>
                            <th className="pb-2 pr-3 font-bold">
                              {isTe ? 'పని / ప్యాకేజీ వివరాలు' : 'Work / Package Description'}
                            </th>
                            <th className="pb-2 text-right font-bold whitespace-nowrap">
                              {isTe ? 'అంచనా వ్యయం' : 'Est. Cost'}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/70">
                          {order.rows.map((row) => (
                            <tr key={row.slNo}>
                              <td className="py-2 pr-3 align-top font-bold text-ink">{row.slNo}</td>
                              <td className="py-2 pr-3 align-top leading-relaxed text-ink/85">
                                {isTe ? row.workTe : row.workEn}
                              </td>
                              <td className="py-2 align-top text-right font-bold tabular-nums text-ink whitespace-nowrap">
                                {row.amount}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="border-t-2 border-border font-bold text-ink">
                            <td colSpan={2} className="pt-2.5 pr-3">
                              {isTe ? order.totalLabelTe : order.totalLabelEn}
                            </td>
                            <td className="pt-2.5 text-right tabular-nums text-primary whitespace-nowrap">
                              {order.totalAmount}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 border-t border-border bg-white px-5 py-4 sm:px-6">
                  <button
                    type="button"
                    onClick={() => openGoModal(order, 0)}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary-dark"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>{isTe ? 'G.O. ప్రతులు చూడండి' : 'View G.O. Document'}</span>
                  </button>

                  <a
                    href={order.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-border bg-background px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isTe ? 'PDF తెరవండి' : 'Open PDF'}</span>
                  </a>

                  <a
                    href={order.pdfUrl}
                    download={order.pdfFilename}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded border border-border bg-background px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isTe ? 'PDF డౌన్‌లోడ్' : 'Download PDF'}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GoDocumentModal
        order={activeGo}
        pageIndex={activeGoPage}
        onClose={() => setActiveGo(null)}
        onChangePage={setActiveGoPage}
      />
    </>
  );
}

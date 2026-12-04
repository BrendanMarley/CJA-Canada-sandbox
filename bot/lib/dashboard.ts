// Deterministic generator for the "Canada Master Digital Team Dashboard" CJA project.
// Import-only (bot/lib is never discovered). Every component id below was copied
// from the existing brand Digital Team / Daily & Weekly reports on the PROD data view.
import { randomUUID } from "node:crypto";
import { NAMEPLATE_SEGMENTS } from "./nameplates.js";

// CJA project JSON is schema-flexible, so the generator works on plain JSON-shaped values.
// biome-ignore lint/suspicious/noExplicitAny: CJA project JSON.
type J = any;

export const DATA_VIEW_ID = "dv_689e0dc5399e4245e4d8e17f";
export const DATA_VIEW_NAME = "GM CA | PROD | Web SDK Data View";
export const DEFAULT_PROJECT_NAME = "Cross-Brand | T1/T2 | National | Master Digital Team Dashboard | WebSDK";

const ORG = "757A02BE532B22BA0A490D4C@AdobeOrg";
const S = (suffix: string): string => `s${ORG}_${suffix}`;
const CM = (suffix: string): string => `cm${ORG}_${suffix}`;
const uid = (): string => randomUUID();

// ---------- entity helpers ----------
const ent = (type: string, id: string, name?: string): J => ({
  id,
  __entity__: true,
  type,
  ...(name ? { __metaData__: { name } } : {}),
});
const metric = (id: string, name: string): J => ent("Metric", id, name);
const seg = (id: string, name: string): J => ent("Segment", id, name);
const cm = (id: string, name: string): J => ent("CalculatedMetric", id, name);
const dim = (id: string, name: string): J => ent("Dimension", id, name);
const dimItem = (dimId: string, value: string): J => ent("DimensionItem", `${dimId}::${value}`, value);
const dateRange = (definition: string, name: string): J => ({
  __entity__: true,
  type: "DateRange",
  __metaData__: { definition, name },
});

const SESSIONS = (): J => metric("metrics/visits", "Sessions");
const PEOPLE = (): J => metric("metrics/visitors", "People");

// ---------- GM Canada components ----------
const BRAND_DIM = "variables/_generalmotors.websdk.digitalData.pageInfo.brand";
const CHANNEL_DIM = "variables/_generalmotors.websdk.digitalData.sessionInfo.channel";
// Alphabetical = the order CJA sorts the brand rows by label, so chart row positions stay deterministic.
const BRANDS = ["buick", "cadillac", "chevrolet", "gmc"] as const;
type Brand = (typeof BRANDS)[number];
const brandItem = (b: string): J => dimItem(BRAND_DIM, b);
const BRAND_SEG: Record<Brand, J> = {
  chevrolet: seg(S("6ae8c246213db267af1bae37"), "Brand = chevrolet"),
  gmc: seg(S("6af770102af4ad1f9767a857"), "Brand = gmc"),
  cadillac: seg(S("6b099b2e71cf1f18f51d6b50"), "Brand = cadillac"),
  buick: seg(S("6b09d248f220cd58b6153104"), "Brand = buick"),
};

const ALL = (): J => seg("All_Visits", "All Data");
const KEA = (): J => seg(S("6a0c706fab874949d6694b33"), "Total KEAs || KEA");
const KBA = (): J => seg(S("6a5655279fa0386355225815"), "Total KBA Activity || KBA");
const HVB = (): J => seg(S("6a5655be6d7bf53a38004bc3"), "Total HVB Activity || HVB");
const HANDOFFS = (): J => seg(S("6a6b9e2c0839f8685160a26e"), "Hand Offs (VIN +Dealer Website) || HVB | EVENT");
const KEA_PCT = (): J => cm(CM("6a85dbc4ea16b46faf072ca0"), "KEA %");
const KBA_PCT = (): J => cm(CM("6a85dc47d845d64db79dadbf"), "KBA %");

type Part = readonly [string, string];
const KEA_PARTS: Part[] = [
  ["6a5f926ae80bf37b051e4f43", "Model Overview Page Engagement (MOV) || KEA | EVENT"],
  ["6a6b8d238dd1326aa2f1add0", "Build Your Own (BYO) || KEA | EVENT"],
];
const KBA_PARTS: Part[] = [
  ["6a6b99b6efb2775a6624bd1e", "Current Offers || KBA | EVENT"],
  ["6a6b9ad7efb2775a6624bd20", "Locate a Vehicle (LAV) || KBA | EVENT"],
  ["6a6b98708d29227461c6c97d", "Payment Estimator || KBA | EVENT"],
  ["6a6b9aa29d17054b4c2423f9", "Locate a Dealer (LAD) || KBA | EVENT"],
  ["6a6b9c8dcbbea77acec21968", "Request a Quote Completions (RAQ) || KBA | EVENT"],
  ["6a6b9b23b70b984330fd0bee", "Request a Test Drive Completions || KBA | EVENT"],
];
const HVB_PARTS: Part[] = [
  ["6a6b9de89d17054b4c2423fa", "Hand Off (VIN) || HVB | EVENT"],
  ["6a6b9e6ddf40e112b7668473", "Handoffs (Dealer Website) || HVB | EVENT"],
  ["6a6b9eb00c33485eb3490016", "Lead Submission || HVB | EVENT"],
];
const TOOL_SEGS: Part[] = [
  ["6ac5420b8c20d24ff2c675cf", "Homepage visits"],
  ["6ac541992c5cba19d8ab4aba", "MOV Visits"],
  ["6ac541d40d177e63359d48c0", "BYO Visits"],
  ["6ac5422f37d3632956d17024", "VSR Visits"],
  ["6ac5431f8c20d24ff2c675d3", "Offers Visits"],
];
const PAID = (): J => seg(S("6abfc4bd39415a29942edb6a"), "Paid Media");
const NONPAID = (): J => seg(S("6abfc4f676068e0b77cfc5cb"), "Non-Paid Media");
const NAMEPLATES: J[] = NAMEPLATE_SEGMENTS.map(([id, name]) => seg(S(id), name));

// ---------- column / table helpers ----------
const colNode = (component: J, name?: string, nodes: J[] = []): J => ({
  _computedValues: [],
  component,
  id: uid(),
  name: name ?? component.__metaData__?.name ?? "",
  nodes,
  visible: true,
});
const colTree = (nodes: J[]): J => ({ _computedValues: [], id: uid(), name: "", nodes, visible: true });
const staticRow = (component: J): J => ({
  component,
  dataSettings: { advancedItemLimit: 5, advancedItemSearch: { alwaysExcludedItems: [], operator: "AND", rules: [] } },
  id: uid(),
});
const ds = (dimension: J): J => ({ dimension, id: uid() });

type TableOpts = {
  cols: J[];
  rows?: J[];
  dims?: J[];
  sortCol?: string | null;
  viewBy?: number;
  name?: string;
};
function freeform({ cols, rows = [], dims = [], sortCol = null, viewBy = 50, name = "" }: TableOpts): J {
  const sort = sortCol
    ? { advancedSortRules: [], asc: false, columnId: sortCol, labelColumn: false }
    : { advancedSortRules: [], asc: true, columnId: "", labelColumn: true };
  return {
    type: "FreeformReportlet",
    name,
    columnTree: colTree(cols),
    freeformTable: {
      alignDatesForTimeDimension: true,
      breakdowns: [],
      collapsed: false,
      dimensionSettings: dims,
      pagination: { currentPage: 0, viewBy },
      settings: { breakdownByPosition: false, rowBasedPercentages: false, showThumbnails: false, totalsType: "allVisits" },
      sort,
      staticRows: rows.map(staticRow),
      statistics: { functions: [], ignoreZeros: true },
    },
    hideTitle: false,
    isConfigVisible: true,
    isReadOnly: false,
    showAnnotations: true,
    showControls: true,
  };
}

const POS_FULL = (): J => ({ autoSize: true, width: 100, x: 0, y: 0 });
type SubOpts = { position?: J; linked?: string; visible?: boolean };
const sub = (name: string, reportlet: J, { position = POS_FULL(), linked = "", visible = true }: SubOpts = {}): J => ({
  collapsed: false,
  colorOverrides: [],
  description: "",
  highlightedItemKeys: [],
  id: uid(),
  isQuickInsightsSubPanel: false,
  itemColorOverrides: [],
  linkedSourceId: linked,
  name,
  position,
  reportlet: { ...reportlet, name: reportlet.name || name },
  type: "genericSubPanel",
  visible,
  visualizationIndex: 1,
});

const caps = (): J => ({
  captions: [],
  hasLoaded: false,
  hiddenCaptions: [],
  isExpanded: false,
  isShowingAll: false,
  selectedCaptionIndex: 0,
});
const selection = (selectedDataPoints: J[]): J => ({
  breakdowns: [],
  parentItemIds: [],
  selectedDataPoints,
  type: "FreeformBreakdownSelection",
});

const lineChart = (name: string, selected: J[]): J => ({
  type: "LineReportlet",
  allowAnomaliesToRescale: false,
  allowForecastingToRescale: false,
  anchorToLeft: false,
  conciseLabels: false,
  disabledLegends: [],
  dualYAxis: false,
  forceZero: false,
  hasLimit: false,
  hideTitle: false,
  intelligentCaptions: caps(),
  isConfigVisible: true,
  legendMappings: { entries: [] },
  legendVisible: true,
  lockType: "positions",
  lockedSelection: selection(selected),
  movingAverageWindow: 7,
  name,
  normalized: false,
  numItems: 14,
  showAnnotations: true,
  showAnomalies: true,
  showControls: true,
  showForecast: false,
  showMax: false,
  showMin: false,
  showTrendline: false,
  showVizSelectorOnSubPanel: false,
  showXAxis: true,
  showYAxis: true,
  trendlineModel: "linear",
  usePercentage: false,
  useRowBasedPercentages: false,
});

const barChart = (name: string, numItems = 10): J => ({
  type: "HorizontalBarReportlet",
  disabledLegends: [],
  dualYAxis: false,
  hasLimit: false,
  hideTitle: false,
  intelligentCaptions: caps(),
  isConfigVisible: true,
  legendMappings: { entries: [] },
  legendVisible: true,
  lockType: "positions",
  name,
  normalized: false,
  numItems,
  showAnnotations: true,
  showControls: true,
  showVizSelectorOnSubPanel: false,
  usePercentage: false,
  useRowBasedPercentages: false,
});

const summaryChange = (name: string, selected: J[]): J => ({
  type: "SummaryChangeReportlet",
  abbreviatePrecision: 0,
  abbreviateValue: false,
  conciseLabels: false,
  displayType: "change",
  hideTitle: false,
  intelligentCaptions: caps(),
  isConfigVisible: true,
  legendVisible: false,
  lockedSelection: selection(selected),
  lockType: "positions",
  name,
  showAnnotations: true,
  showControls: true,
  showVizSelectorOnSubPanel: false,
  usePercentage: false,
  useRowBasedPercentages: false,
});

const textBox = (name: string, ops: J[]): J => ({
  type: "TextReportlet",
  conciseLabels: false,
  disabled: false,
  hideTitle: true,
  isConfigVisible: true,
  name,
  readOnly: false,
  showAnnotations: true,
  showControls: true,
  showVizSelectorOnSubPanel: false,
  textContent: JSON.stringify({ ops }),
  useRowBasedPercentages: false,
});
const heading = (text: string): J[] => [
  { attributes: { color: "#2e2e2e", bold: true }, insert: text },
  { attributes: { align: "center", header: 2 }, insert: "\n" },
];

// ---------- panel helpers ----------
const RS: J = { ...ent("ReportSuite", DATA_VIEW_ID), __metaData__: { name: DATA_VIEW_NAME, rsid: DATA_VIEW_ID } };

function segmentGroups(): J[] {
  return [
    {
      componentOptions: [
        { component: seg(S("6a5e5d23975f472abf4476d1"), "Exclude Wbraid Traffic"), isActive: true },
        { component: seg(S("6a85e4d5bf995f3a85d03eae"), "All Brands | Exclude Match & Win + Contest | EVENT"), isActive: true },
      ],
      groupName: "Standard Exclusions",
      hasNoFilter: true,
      rootContext: { id: "hits", name: "Event" },
      runAs: "segment",
      showGroupName: true,
    },
    {
      dynamicDimension: dim("variables/placeContext.geo.countryCode", "Geo | Country code"),
      groupName: "Country (default: all)",
      hasNoFilter: true,
      selectedComponentOptions: [],
      showGroupName: true,
    },
    {
      dynamicDimension: dim("variables/device.type", "Device Type"),
      groupName: "Device Type",
      hasNoFilter: true,
      selectedComponentOptions: [],
      showGroupName: true,
    },
    {
      componentOptions: [
        { component: seg(S("6a79d6920f9486157f698b31"), "T1 + Organic Site Visits | SESSION"), isActive: false },
        { component: seg(S("6a79d6830f9486157f698b30"), "T2 Site Visits | SESSION"), isActive: false },
      ],
      groupName: "Media Type",
      hasNoFilter: true,
      rootContext: { id: "hits", name: "Event" },
      runAs: "segment",
      showGroupName: true,
    },
  ];
}

type PanelOpts = { range: J; collapsed?: boolean; description?: string };
const panel = (name: string, subPanels: J[], { range, collapsed = false, description = "" }: PanelOpts): J => ({
  collapsed,
  dateRange: range,
  datesAreRelativeToPanel: false,
  description,
  id: uid(),
  name,
  position: { autoSize: true, width: 100, x: 0, y: 0 },
  reportSuite: RS,
  segmentGroups: segmentGroups(),
  subPanels,
  type: "panel",
});

const L30 = (): J => dateRange("td-30d/td", "Last 30 days (excl. today)");
const P30 = (): J => dateRange("td-60d/td-30d", "Prior 30 days");
const L13M = (): J => dateRange("tm-13m/tm", "Last 13 full months");

// ---------- brand KPI table: scorecard + source for every trend line ----------
type KpiKey = "sessions" | "people" | "kea" | "kba" | "hvb" | "hand";
function brandKpiTable(withRates: boolean): { reportlet: J; ids: Record<KpiKey, string> } {
  const ids = {} as Record<KpiKey, string>;
  const mk = (key: KpiKey, comp: J, nested?: J): J => {
    if (nested) {
      const inner = colNode(nested);
      ids[key] = inner.id;
      return colNode(comp, comp.__metaData__.name, [inner]);
    }
    const n = colNode(comp);
    ids[key] = n.id;
    return n;
  };
  const cols = [
    mk("sessions", SESSIONS()),
    mk("people", PEOPLE()),
    mk("kea", KEA(), SESSIONS()),
    mk("kba", KBA(), SESSIONS()),
    mk("hvb", HVB(), SESSIONS()),
    mk("hand", HANDOFFS(), SESSIONS()),
  ];
  if (withRates) cols.push(colNode(KEA_PCT()), colNode(KBA_PCT()));
  return { reportlet: freeform({ cols, rows: BRANDS.map(brandItem), name: "Brand Scorecard" }), ids };
}

const cellsFor = (colId: string): J[] =>
  BRANDS.map((b, i) => ({ columnId: colId, rowItem: brandItem(b), rowPosition: i }));

const TREND_TITLES: Record<KpiKey, string> = {
  sessions: "Sessions by Brand",
  people: "People by Brand",
  kea: "KEA Sessions by Brand (Key Engagement Activities)",
  kba: "KBA Sessions by Brand (Key Buying Activities)",
  hvb: "HVB Sessions by Brand (High Value Behavior)",
  hand: "Handoffs by Brand (VIN + Dealer Website)",
};
function trendCharts(tableId: string, ids: Record<KpiKey, string>): J[] {
  return (Object.keys(TREND_TITLES) as KpiKey[]).map((k, i) =>
    sub(TREND_TITLES[k], lineChart(TREND_TITLES[k], cellsFor(ids[k])), {
      linked: tableId,
      position: { autoHeight: 377, autoSize: true, width: 50, x: i % 2 === 0 ? 0 : 50, y: 0 },
    })
  );
}

// KPI tile = hidden single-row table (L30 vs P30) + SummaryChange visualization.
function tile(label: string, rowComp: J, metricComp: J, x: number): J[] {
  const innerCur = colNode(metricComp);
  const innerPri = colNode(metricComp);
  const table = freeform({
    cols: [colNode(L30(), "Last 30 days", [innerCur]), colNode(P30(), "Prior 30 days", [innerPri])],
    rows: [rowComp],
    name: `${label} (tile source)`,
  });
  const tableSub = sub(`${label} (tile source)`, table, { visible: false });
  const tileSub = sub(
    label,
    summaryChange(label, [
      { columnId: innerCur.id, rowItem: rowComp, rowPosition: 0 },
      { columnId: innerPri.id, rowItem: rowComp, rowPosition: 0 },
    ]),
    {
      linked: tableSub.id,
      position: { autoHeight: 250, autoSize: false, fixedHeight: 250, width: 16.66, x, y: 0 },
    }
  );
  return [tileSub, tableSub];
}

const nested = (comp: J, label: string): J => colNode(comp, label, [colNode(SESSIONS(), "Sessions")]);

// =====================================================================
export type BuildOptions = { name?: string; description?: string };

export function buildProjectBody(opts: BuildOptions = {}): J {
  const panels: J[] = [];

  // 1 | Overview
  {
    const { reportlet, ids } = brandKpiTable(true);
    const scorecard = sub("Brand Scorecard | Last 30 Days", reportlet);
    const tiles = [
      tile("Sessions | vs prior 30d", ALL(), SESSIONS(), 0),
      tile("People | vs prior 30d", ALL(), PEOPLE(), 16.66),
      tile("KEA Sessions | vs prior 30d", KEA(), SESSIONS(), 33.32),
      tile("KBA Sessions | vs prior 30d", KBA(), SESSIONS(), 49.98),
      tile("HVB Sessions | vs prior 30d", HVB(), SESSIONS(), 66.64),
      tile("Handoffs | vs prior 30d", HANDOFFS(), SESSIONS(), 83.3),
    ];
    const header = sub(
      "Header",
      textBox("Header", [
        ...heading("CANADA MASTER DASHBOARD | Chevrolet  |  GMC  |  Cadillac  |  Buick"),
        {
          attributes: { align: "center" },
          insert:
            "Last 30 full days (excl. today) vs prior 30 days. Data view: GM CA | PROD | Web SDK. Use the Country, Device and Media Type dropdowns to scope (default = all traffic).\n",
        },
        { attributes: { bold: true }, insert: "KEA" },
        { insert: " = session with MOV or BYO engagement.  " },
        { attributes: { bold: true }, insert: "KBA" },
        { insert: " = session with Current Offers, Locate a Vehicle, Payment Estimator, Locate a Dealer, Request a Quote or Request a Test Drive.  " },
        { attributes: { bold: true }, insert: "HVB" },
        { insert: " = session with a lead submission or dealer / VIN handoff.  " },
        { attributes: { bold: true }, insert: "Handoffs" },
        { insert: " = VIN + dealer-website handoffs.\n" },
      ]),
      { position: { autoHeight: 175, autoSize: false, fixedHeight: 175, width: 100, x: 0, y: 0 } }
    );
    panels.push(
      panel(
        "1 | OVERVIEW & DAILY TREND | Last 30 Days",
        [header, ...tiles.map((t) => t[0]), ...trendCharts(scorecard.id, ids), scorecard, ...tiles.map((t) => t[1])],
        { range: L30(), description: "Headline KPIs vs prior 30 days, daily trend lines by brand, and the brand scorecard." }
      )
    );
  }

  // 2 | 13-month trend
  {
    const { reportlet, ids } = brandKpiTable(false);
    const table = sub("Brand KPIs | 13 Full Months", reportlet);
    panels.push(
      panel("2 | 13-MONTH ROLLING TREND", [...trendCharts(table.id, ids), table], {
        range: L13M(),
        description: "Monthly trend by brand for Sessions, People, KEA, KBA, HVB and Handoffs.",
      })
    );
  }

  // 3 | Sources
  {
    const channelDim = dim(CHANNEL_DIM, "Last Touch Channels");
    const sess = colNode(SESSIONS(), "Sessions");
    const channelTable = sub(
      "Marketing Channel Performance (all 4 brands)",
      freeform({
        cols: [
          sess,
          colNode(PEOPLE(), "People"),
          nested(KEA(), "KEA"),
          nested(KBA(), "KBA"),
          nested(HVB(), "HVB"),
          nested(HANDOFFS(), "Handoffs"),
          colNode(KEA_PCT(), "KEA %"),
          colNode(KBA_PCT(), "KBA %"),
        ],
        dims: [ds(channelDim)],
        sortCol: sess.id,
        viewBy: 15,
        name: "Marketing Channel Performance",
      })
    );
    const channelBar = sub("Sessions by Marketing Channel", barChart("Sessions by Marketing Channel"), {
      linked: channelTable.id,
      position: { autoHeight: 377, autoSize: true, width: 100, x: 0, y: 0 },
    });
    const brandCols = BRANDS.map((b) => nested(BRAND_SEG[b], b));
    const channelByBrand = sub(
      "Sessions by Channel x Brand",
      freeform({ cols: brandCols, dims: [ds(channelDim)], sortCol: brandCols[2]!.id, viewBy: 15, name: "Channel x Brand" })
    );
    const ppSess = colNode(SESSIONS(), "Sessions");
    const paidTable = sub(
      "Paid vs Non-Paid Media (all 4 brands)",
      freeform({
        cols: [ppSess, nested(KEA(), "KEA"), nested(KBA(), "KBA"), nested(HVB(), "HVB"), colNode(KEA_PCT(), "KEA %"), colNode(KBA_PCT(), "KBA %")],
        rows: [NONPAID(), PAID()], // alphabetical label order: Non-Paid (0), Paid (1)
        name: "Paid vs Non-Paid",
      })
    );
    const paidLine = sub(
      "Paid vs Non-Paid Sessions | Daily",
      lineChart("Paid vs Non-Paid Sessions | Daily", [
        { columnId: ppSess.id, rowItem: NONPAID(), rowPosition: 0 },
        { columnId: ppSess.id, rowItem: PAID(), rowPosition: 1 },
      ]),
      { linked: paidTable.id, position: { autoHeight: 377, autoSize: true, width: 100, x: 0, y: 0 } }
    );
    const paidByBrand = sub(
      "Paid vs Non-Paid Sessions by Brand",
      freeform({ cols: [nested(PAID(), "Paid Media"), nested(NONPAID(), "Non-Paid Media")], rows: BRANDS.map(brandItem), name: "Paid vs Non-Paid by Brand" })
    );
    panels.push(
      panel("3 | SOURCES | Marketing Channels & Paid Media", [channelBar, channelTable, channelByBrand, paidLine, paidTable, paidByBrand], {
        range: L30(),
        description: "Where traffic comes from and how each channel performs on KEA / KBA / HVB.",
      })
    );
  }

  // 4 | KEA / KBA / HVB detail + shopping tools
  {
    const partTable = (title: string, parts: Part[]): J =>
      sub(
        title,
        freeform({
          cols: [colNode(SESSIONS(), "Sessions"), ...parts.map(([id, name]) => nested(seg(S(id), name), name))],
          rows: BRANDS.map(brandItem),
          name: title,
        })
      );
    panels.push(
      panel(
        "4 | KEA / KBA / HVB & SHOPPING TOOLS by Brand",
        [
          partTable("KEA Detail by Brand (Key Engagement Activities)", KEA_PARTS),
          partTable("KBA Detail by Brand (Key Buying Activities)", KBA_PARTS),
          partTable("HVB Detail by Brand (High Value Behavior)", HVB_PARTS),
          partTable("Shopping Tool Reach by Brand (sessions that touched each area)", TOOL_SEGS),
        ],
        { range: L30(), description: "Component-level KEA / KBA / HVB and shopping tool reach for each brand." }
      )
    );
  }

  // 5 | Audience
  {
    const brandCols = (): J[] => BRANDS.map((b) => nested(BRAND_SEG[b], b));
    const devRows = ["Mobile Phone", "Desktop", "Tablet"].map((v) => dimItem("variables/device.type", v));
    const nrDim = "variables/_generalmotors.websdk.digitalData.visitorProfile.newrepeatvisitor90";
    const nrRows = ["new", "repeat"].map((v) => dimItem(nrDim, v));
    panels.push(
      panel(
        "5 | AUDIENCE | Device & New vs Repeat by Brand",
        [
          sub("Sessions by Device x Brand", freeform({ cols: brandCols(), rows: devRows, name: "Sessions by Device x Brand" })),
          sub("New vs Repeat Sessions x Brand (90-day)", freeform({ cols: brandCols(), rows: nrRows, name: "New vs Repeat x Brand" })),
        ],
        { range: L30(), description: "Device mix and new vs repeat sessions for each brand." }
      )
    );
  }

  // 6 | Nameplates (collapsed: heavy)
  {
    const sess = colNode(SESSIONS(), "Sessions");
    const table = freeform({
      cols: [sess, colNode(PEOPLE(), "People"), nested(KEA(), "KEA"), nested(KBA(), "KBA"), nested(HVB(), "HVB"), nested(HANDOFFS(), "Handoffs")],
      rows: NAMEPLATES,
      sortCol: sess.id,
      viewBy: 25,
      name: "Nameplate Performance",
    });
    panels.push(
      panel("6 | NAMEPLATES | All Brands (collapsed by default to speed up load)", [sub("Nameplate Performance | All Brands (sorted by Sessions)", table)], {
        range: L30(),
        collapsed: true,
        description: "Sessions and KEA/KBA/HVB/Handoffs by nameplate segment. Expand panel to run (heavy).",
      })
    );
  }

  return {
    definition: {
      additionalCuratedComponents: [],
      aiAssisted: 0,
      colorScheme: {
        id: "default",
        label: "",
        value: ["#00C0C7", "#5144D3", "#E8871A", "#DA3490", "#9089FA", "#47E26F", "#2780EB", "#6F38B1", "#DFBF03", "#CB6F10", "#268D6C", "#9BEC54", "#5EABFA", "#BE40CC", "#F56BB7", "#FEE02D"],
      },
      countRepeatInstances: true,
      creationSource: "cja-mcp",
      currentWorkspaceIndex: 0,
      customColorSchemes: [],
      isCurated: false,
      showAnnotations: true,
      version: "110",
      viewDensity: "expanded",
      workspaces: [{ id: uid(), name: "", panels }],
    },
    description:
      opts.description ??
      "Master dashboard comparing the four Canadian GM brand sites (Chevrolet, GMC, Cadillac, Buick): KEA / KBA / HVB / Handoffs, traffic trends and sources.",
    dataId: DATA_VIEW_ID,
    name: opts.name ?? DEFAULT_PROJECT_NAME,
    rsid: DATA_VIEW_ID,
    type: "project",
  };
}

export function summarize(body: J): J {
  const panels: J[] = body.definition.workspaces[0].panels;
  return {
    name: body.name,
    dataViewId: body.dataId,
    panels: panels.map((p) => ({ name: p.name, subPanels: p.subPanels.length, collapsed: p.collapsed })),
  };
}

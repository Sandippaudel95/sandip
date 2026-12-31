import type { Publication } from "./types";

/* Peer-reviewed journal articles, newest first. */
export const publications: Publication[] = [
  {
    // Published version of the working paper that was listed as
    // "Long-memory and asymmetric volatility in a frontier equity market:
    // GARCH-family evidence from NEPSE and sector indices". Retitled, with
    // Marasini joining; the abstract confirms the same GARCH-family models
    // over the market index and the sectoral indices.
    year: 2026,
    status: "published",
    citation:
      "Paudel, S., Neupane, P., Marasini, A., and Sapkota, P. (2026). Disentangling volatility persistence: Structural breaks, long memory, and sectoral heterogeneity in Nepal's equity market.",
    outlet:
      "The International Research Journal of Management Science, 11(1), 1-36.",
    // NepJOL journal, so no Scimago quartile; JPPS is the mark it carries.
    jppsStarRated: true,
    doi: "https://doi.org/10.3126/irjms.v11i1.103678",
  },
  {
    // Retitled between submission and acceptance: this was on the
    // working-paper list as "Evolution of market efficiency in Nepal:
    // sectoral insights through skewed multifractal detrended fluctuation
    // analysis". The published title is the citable one.
    year: 2026,
    status: "published",
    citation:
      "Paudel, S., and Sapkota, P. (2026). Asymmetric multifractality and the evolution of market efficiency in Nepal: Regime-conditional evidence from NEPSE sectoral indices.",
    outlet: "Cogent Economics & Finance, 14(1), 2761796.",
    quartile: "Q2",
    doi: "https://doi.org/10.1080/23322039.2026.2761796",
  },
  {
    // Previously tagged 2025 on the old site while cited as (2026); the DOI
    // and the citation both say 2026, so 2026 is correct.
    year: 2026,
    status: "published",
    citation:
      "Paudel, S. (2026). Non-linear properties of Nepalese capital market: A multifractal detrended fluctuation analysis approach.",
    outlet: "Social Sciences & Humanities Open, 14, 103174.",
    quartile: "Q1",
    // The old link carried a trailing period, which 404s at doi.org.
    doi: "https://doi.org/10.1016/j.ssaho.2026.103174",
  },
  {
    year: 2026,
    status: "published",
    citation:
      "Bhandari, O. P., Paudel, S., and Paudel, S. (2026). Green finance instruments and sustainable industrial transformation in the age of Industry 5.0.",
    outlet: "Academia Journal of Humanities & Social Sciences, 3, 282-309.",
    doi: "https://doi.org/10.3126/ajhss.v3i1.96860",
  },
  {
    year: 2026,
    status: "published",
    citation:
      "Paudel, S., Gyawali, B., Paudel, S., and Khanal, M. N. (2026). Towards Industry 5.0: a bibliometric analysis of green finance, digital transformation, and ESG research.",
    outlet: "The Lumbini Journal of Business and Economics, 14(1), 69-87.",
    doi: "https://doi.org/10.3126/ljbe.v14i1.92007",
  },
  {
    year: 2026,
    status: "published",
    citation:
      "Adhikari, L., Sapkota, P., Paudel, S., and Bhandari, N. R. (2026). Risk reward: unveiling credit risk and performance of commercial banks in Nepal.",
    outlet: "Janabhawana Research Journal, 5(1), 124-143.",
    doi: "https://doi.org/10.3126/jrj.v5i1.97906",
  },
  {
    year: 2025,
    status: "published",
    citation:
      "Paudel, S., and Bhandari, O. P. (2025). Lived experiences of corruption in public service delivery: a phenomenological study in Butwal, Nepal.",
    outlet: "Journal of Interdisciplinary Studies, 14(1), 111-132.",
    doi: "https://doi.org/10.3126/jis.v14i1.88420",
  },
  {
    year: 2025,
    status: "published",
    citation:
      "Poudel, P., and Paudel, S. (2025). Quantitative trading strategy, backtesting, and performance analysis using Python: a data-driven analysis.",
    outlet: "Quest Journal of Management and Social Sciences, 7(2), 219-238.",
    doi: "https://doi.org/10.3126/qjmss.v7i2.87782",
  },
  {
    year: 2025,
    status: "published",
    citation:
      "Panday, S., and Paudel, S. (2025). Role of energy consumption on economic growth: evidence from Nepal.",
    outlet: "The Lumbini Journal of Business and Economics, 13(2), 167-181.",
    doi: "https://doi.org/10.3126/ljbe.v13i2.82930",
  },
  {
    year: 2025,
    status: "published",
    citation:
      "Paudel, S. (2025). From knowledge to action: students' personal financial management in Rupandehi District of Nepal.",
    outlet: "KMC Journal, 7(2), 310-330.",
    doi: "https://doi.org/10.3126/kmcj.v7i2.83454",
  },
  {
    year: 2024,
    status: "published",
    citation:
      "Paudel, S. (2024). Predicting NEPSE index: an ARIMA-based model.",
    outlet: "The Lumbini Journal of Business and Economics, 12(1), 16-29.",
    doi: "https://doi.org/10.3126/ljbe.v12i1.70318",
  },
  {
    year: 2021,
    status: "published",
    citation:
      "Tandan, L., and Paudel, S. (2021). The relationship among the inflation, broad money, and economic growth: evidence from Nepal.",
    outlet: "The Lumbini Journal of Business and Economics, 9(1-2), 68-73.",
    doi: "https://doi.org/10.3126/ljbe.v9i1-2.45989",
  },
];

/* Working papers and manuscripts under review. */
export const workingPapers: Publication[] = [
  {
    status: "revising",
    statusLabel: "Revising after presentation",
    citation:
      "Paudel, S., Agrahari, R., and Sapkota, P. (2026). Socio-cultural drivers of women's empowerment in rural Nepal: the mediating roles of family support and mobility.",
  },
  {
    status: "revising",
    statusLabel: "Revising after presentation",
    citation:
      "Paudel, S., and Paudel, S. (2026). The impact of teaching method on long-term knowledge retention: a quasi-experimental study of financial concept retention among management students.",
  },
  {
    status: "in-progress",
    statusLabel: "In progress",
    citation:
      "Paudel, S., Sapkota, P., Gautam, A., Jnawali, G., and Bhandari, O. P. (2026). Effects of meal planning, portion control, food preservation, and leftover management on household food waste prevention: the moderating role of food types.",
  },
];

/* Commissioned, non-academic research. */
export const consultancyReports: Publication[] = [
  {
    status: "published",
    year: 2025,
    citation:
      "Sapkota, P., Paudel, S., and Pun, D. B. (2025). Effectiveness analysis of Butwal Industrial Trade Fair, 2081.",
    outlet:
      "Commissioned report for the Butwal Chamber of Commerce and Industry, Rupandehi.",
  },
];

import type { Post } from "./types";

/* ==========================================================================
   Blog posts, newest first.

   To add a post, add an entry to the array below. Nothing else needs
   touching: the index page, the sitemap, the JSON-LD and the reading time
   are all derived from this file.

   Two rules that matter:

   1. `slug` becomes the URL and is never changed once a post is published,
      because changing it breaks every existing link to it.
   2. `references` are rendered in the order written, so they must be
      entered in APA alphabetical order. They are not sorted automatically:
      APA orders a shared first author by the second author's surname, and
      single-author works before multi-author ones, which no sort of the
      author string gets right.
   ========================================================================== */

export const posts: Post[] = [
  {
    slug: "can-nepals-stock-market-be-predicted",
    title:
      "Can Nepal's stock market be predicted? And other questions I keep asking",
    summary:
      "An ARIMA model fitted 27 years of NEPSE data well. Two years later, multifractal analysis of the same market found a structure that model cannot capture. Both results stand, and the gap between them is the interesting part.",
    date: "2026-12-23",
    tags: [
      "NEPSE",
      "Market efficiency",
      "Financial econometrics",
      "Research methods",
    ],
    body: [
      {
        type: "paragraph",
        text: "In 2024 I fitted a forecasting model to 27 years of NEPSE data, and it fitted well. Two years later I tested the same market with a different method and found a structure that a simple forecasting model is not built to capture.",
      },
      {
        type: "paragraph",
        text: "Both results stand, and the gap between them says a lot about Nepal's economy. It leaves patterns you can measure, but they rarely behave as neatly as the textbook version.",
      },
      {
        type: "paragraph",
        text: "I have been studying those patterns since 2018, with students and colleagues as co-authors on most of the papers. This post walks through what we have looked at so far, what we found, and what I would be careful about concluding.",
      },

      {
        type: "heading",
        text: "The stock market has memory, but not a simple one",
      },
      {
        type: "paragraph",
        text: "The 2024 study used 6,143 daily observations of the NEPSE index, starting in 1997. An ARIMA(2,1,1) model fitted the series well (Paudel, 2024). In plain terms, recent movements and recent shocks carry some information about what comes next.",
      },
      {
        type: "paragraph",
        text: "ARIMA is a linear model, though, and it treats small and large movements in much the same way. So I went back with multifractal detrended fluctuation analysis, which asks whether calm days and turbulent days follow different rules.",
      },
      {
        type: "paragraph",
        text: "In NEPSE they do. The generalised Hurst exponent changed with the size of the fluctuation, with a spread of 0.443, and the multifractal spectrum was 1.146 wide (Paudel, 2026). Those figures point to strong multifractality: no single number describes how this market behaves.",
      },
      {
        type: "paragraph",
        text: "Pitambar Sapkota and I then took the question to the sectoral indices. That paper looks at asymmetry and at how market efficiency evolves under different market regimes (Paudel & Sapkota, 2026).",
      },

      { type: "heading", text: "What this means for a trading strategy" },
      {
        type: "paragraph",
        text: "Prince Poudel and I tested a rule-based, long-only strategy for NEPSE in Python. It combined a Z-score, the Relative Strength Index and a 240-day moving average.",
      },
      {
        type: "paragraph",
        text: "The strategy did not significantly beat buy-and-hold on raw daily returns. It did have smaller drawdowns and better risk-adjusted performance (Poudel & Paudel, 2025). The rules helped with controlling losses, not with beating the market.",
      },
      {
        type: "note",
        text: "A backtest describes the past, so please read this as research and not as investment advice.",
      },

      { type: "heading", text: "Economic growth: linked does not mean caused" },
      {
        type: "paragraph",
        text: "The earliest paper here, written while I was an MBA student, was on imports, exports and growth in Nepal (Paudel, 2018). Government expenditure came next (Rasaily & Paudel, 2019), and then inflation and money supply, where we found a long-run association with growth (Tandan & Paudel, 2021).",
      },
      {
        type: "paragraph",
        text: "The energy study shows why the wording matters. Using annual data from 1980/81 to 2023/24, Soniya Panday and I found that energy use, capital formation and GDP move together in the long run. Petroleum consumption also had a positive short-run effect on GDP.",
      },
      {
        type: "paragraph",
        text: "Yet the Granger causality test showed no direct causality from energy consumption to growth (Panday & Paudel, 2025). Petroleum use led capital formation instead. If you read only the first result, you would write a different policy recommendation.",
      },

      { type: "heading", text: "Banks: the risk is in the lending" },
      {
        type: "paragraph",
        text: "In a panel study of Nepalese commercial banks covering fiscal years 2076/77 to 2080/81 B.S., credit risk reduced financial performance (Adhikari et al., 2026). The result is not surprising, but it puts the management of bad loans at the centre of bank profitability.",
      },
      {
        type: "paragraph",
        text: "Other papers approach the sector from different sides:",
      },
      {
        type: "list",
        items: [
          "financial performance before and after mergers (Kunwar & Paudel, 2023)",
          "e-banking and customer satisfaction (Belbase & Paudel, 2023)",
          "employee absenteeism (Banjade & Paudel, 2024)",
          "liquidity regulation and lending (Malla & Paudel, n.d.)",
        ],
      },

      { type: "heading", text: "People: knowing is not the same as doing" },
      {
        type: "paragraph",
        text: "I surveyed 500 college students in Rupandehi about how they manage money. Financial literacy had a direct positive effect on their financial management, but part of its influence ran through attitude and behaviour (Paudel, 2025). Teaching the concepts matters, and so does helping students form the habit.",
      },
      {
        type: "paragraph",
        text: "The corruption study is the one that relied on listening instead of numbers. Om Prakash Bhandari and I interviewed five people who had used government offices in Butwal. They described informal payments as a way to save time in a system of complicated procedures and heavy paperwork (Paudel & Bhandari, 2025).",
      },
      {
        type: "paragraph",
        text: "They also knew the practice was damaging. Five interviews cannot tell us how common this is, but they help explain why it continues. We argued for simpler, more transparent procedures and not only for punishing individuals.",
      },
      {
        type: "paragraph",
        text: "Closer to home, Arbind Pathak and I studied how satisfied tourists were with Lumbini's tourism products and market (Pathak & Paudel, 2019).",
      },

      { type: "heading", text: "Where the work is heading" },
      {
        type: "paragraph",
        text: "Two recent papers map the research on green finance, digital transformation and ESG as industry moves towards what is being called Industry 5.0. One identified seven thematic clusters and found emerging economies, particularly China and the Middle East, driving the research frontier (Paudel et al., 2026). The other analysed 478 publications from 2016 to 2026 (Bhandari et al., 2026).",
      },

      {
        type: "heading",
        text: "Three things I would tell a student researcher",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Try a second method. ARIMA and multifractal analysis looked at the same index and showed different things. Neither was wasted effort.",
          "Report the result that complicates your story. The missing causality in the energy study and the ordinary returns in the trading study are the most useful parts of those papers.",
          "Match the method to the question. A regression could not have told us why people in Butwal pay to skip a queue. A conversation could.",
        ],
      },
      {
        type: "paragraph",
        text: "If you are working on something similar, or you disagree with any of this, I would be glad to hear from you.",
      },
    ],
    references: [
      {
        authors: "Adhikari, L., Sapkota, P., Paudel, S., & Bhandari, N. R.",
        year: "2026",
        title:
          "Risk reward: Unveiling credit risk and performance of commercial banks in Nepal",
        source: "Janabhawana Research Journal",
        volume: "5",
        issue: "1",
        pages: "124–143",
        url: "https://doi.org/10.3126/jrj.v5i1.97906",
      },
      {
        authors: "Banjade, S., & Paudel, S.",
        year: "2024",
        title:
          "Factors affecting employee absenteeism in Nepalese commercial banks",
        source: "International Journal of Business & Sustainable Development",
        volume: "1",
        issue: "2",
        pages: "1–13",
      },
      {
        authors: "Belbase, N., & Paudel, S.",
        year: "2023",
        title: "Impact of e-banking on customer satisfaction",
        source: "International Journal of Management and Commerce",
        volume: "5",
        issue: "1",
        pages: "25–31",
      },
      {
        authors: "Bhandari, O. P., Paudel, S., & Paudel, S.",
        year: "2026",
        title:
          "Green finance instruments and sustainable industrial transformation in the age of Industry 5.0",
        source: "Academia Journal of Humanities & Social Sciences",
        volume: "3",
        pages: "282–309",
        url: "https://doi.org/10.3126/ajhss.v3i1.96860",
      },
      {
        authors: "Kunwar, R., & Paudel, S.",
        year: "2023",
        title:
          "Financial performance analysis of pre-post merger of commercial bank in Nepal",
        source: "International Journal of Finance and Commerce",
        volume: "5",
        issue: "1",
        pages: "47–54",
      },
      {
        authors: "Malla, M., & Paudel, S.",
        year: "n.d.",
        title:
          "Liquidity regulation and bank lending in Nepalese commercial bank",
      },
      {
        authors: "Panday, S., & Paudel, S.",
        year: "2025",
        title: "Role of energy consumption on economic growth: Evidence from Nepal",
        source: "The Lumbini Journal of Business and Economics",
        volume: "13",
        issue: "2",
        pages: "167–181",
        url: "https://doi.org/10.3126/ljbe.v13i2.82930",
      },
      {
        authors: "Pathak, A., & Paudel, S.",
        year: "2019",
        title:
          "Tourist satisfaction towards tourism products and market with special reference to Lumbini",
        source: "International Journal of Scientific and Research Publications",
        volume: "9",
      },
      {
        authors: "Paudel, S.",
        year: "2018",
        title: "Import, export and economic growth of Nepal: Empirical analysis",
        source: "International Journal of Scientific & Engineering Research",
        volume: "9",
        issue: "12",
        pages: "1262–1278",
      },
      {
        authors: "Paudel, S.",
        year: "2024",
        title: "Predicting NEPSE index: An ARIMA-based model",
        source: "The Lumbini Journal of Business and Economics",
        volume: "12",
        issue: "1",
        pages: "16–29",
        url: "https://doi.org/10.3126/ljbe.v12i1.70318",
      },
      {
        authors: "Paudel, S.",
        year: "2025",
        title:
          "From knowledge to action: Students' personal financial management in Rupandehi District of Nepal",
        source: "KMC Journal",
        volume: "7",
        issue: "2",
        pages: "310–330",
        url: "https://doi.org/10.3126/kmcj.v7i2.83454",
      },
      {
        authors: "Paudel, S.",
        year: "2026",
        title:
          "Non-linear properties of Nepalese capital market: A multifractal detrended fluctuation analysis approach",
        source: "Social Sciences & Humanities Open",
        volume: "14",
        pages: "Article 103174",
        url: "https://doi.org/10.1016/j.ssaho.2026.103174",
      },
      {
        authors: "Paudel, S., & Bhandari, O. P.",
        year: "2025",
        title:
          "Lived experiences of corruption in public service delivery: A phenomenological study in Butwal, Nepal",
        source: "Journal of Interdisciplinary Studies",
        volume: "14",
        issue: "1",
        pages: "111–132",
        url: "https://doi.org/10.3126/jis.v14i1.88420",
      },
      {
        authors: "Paudel, S., Gyawali, B., Paudel, S., & Khanal, M. N.",
        year: "2026",
        title:
          "Towards Industry 5.0: A bibliometric analysis of green finance, digital transformation, and ESG research",
        source: "The Lumbini Journal of Business and Economics",
        volume: "14",
        issue: "1",
        pages: "69–87",
        url: "https://doi.org/10.3126/ljbe.v14i1.92007",
      },
      {
        authors: "Paudel, S., & Sapkota, P.",
        year: "2026",
        title:
          "Asymmetric multifractality and the evolution of market efficiency in Nepal: Regime-conditional evidence from NEPSE sectoral indices",
        source: "Cogent Economics & Finance",
        volume: "14",
        issue: "1",
        pages: "Article 2761796",
        url: "https://doi.org/10.1080/23322039.2026.2761796",
      },
      {
        authors: "Poudel, P., & Paudel, S.",
        year: "2025",
        title:
          "Quantitative trading strategy, backtesting, and performance analysis using Python: A data-driven analysis",
        source: "Quest Journal of Management and Social Sciences",
        volume: "7",
        issue: "2",
        pages: "219–238",
        url: "https://doi.org/10.3126/qjmss.v7i2.87782",
      },
      {
        authors: "Rasaily, A., & Paudel, S.",
        year: "2019",
        title:
          "Impact of government expenditures on economic growth: Case of Nepal",
        source:
          "International European Extended Enablement in Science, Engineering & Management",
        volume: "10",
        issue: "6",
        pages: "167–174",
      },
      {
        authors: "Tandan, L., & Paudel, S.",
        year: "2021",
        title:
          "The relationship among the inflation, broad money and economic growth: Evidence from Nepal",
        source: "The Lumbini Journal of Business and Economics",
        volume: "9",
        issue: "1–2",
        pages: "68–73",
        url: "https://doi.org/10.3126/ljbe.v9i1-2.45989",
      },
    ],
  },
];

/** Newest first, so the index and the sitemap cannot disagree on order. */
export const postsByDate = (): Post[] =>
  [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string): Post | undefined =>
  posts.find((p) => p.slug === slug);

/**
 * Reading time in whole minutes, at 220 words a minute.
 *
 * Counted from the body rather than stored, so editing a post cannot leave
 * a stale figure behind. References are excluded: nobody reads a reference
 * list end to end, and counting it would inflate an academic post badly.
 */
export function readingMinutes(post: Post): number {
  const words = post.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.text))
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

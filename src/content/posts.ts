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
        title:
          "Role of energy consumption on economic growth: Evidence from Nepal",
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
        title:
          "Import, export and economic growth of Nepal: Empirical analysis",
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
  {
    slug: "how-to-choose-a-finance-thesis-topic-in-nepal",
    title: "How to choose a finance thesis topic in Nepal",
    summary:
      "Many Nepalese finance students pick a topic only because a senior already studied it, so similar studies are repeated every year. A simple process for finding one that is relevant, original and actually researchable.",
    date: "2026-12-23",
    tags: ["Thesis supervision", "Research methods", "Students"],
    body: [
      {
        type: "paragraph",
        text: "The selection of a thesis topic is the first major decision in any research journey. A suitable topic keeps the student motivated and makes the later stages easier, while a weak topic creates problems in the literature review, data collection and analysis. In Nepal, many students of finance select a topic only because a senior has already studied it. As a result, similar studies are repeated every year with little new contribution. This article discusses a simple process that helps students to select a relevant and researchable topic in finance.",
      },
      { type: "heading", text: "Start from a broad area of interest" },
      {
        type: "paragraph",
        text: "A thesis takes several months to complete. Hence, the student should begin with an area that he or she truly wants to understand. In the Nepalese context, common areas include banking, the capital market, personal finance, public finance, and green finance. At this stage, a precise title is not necessary. It is enough to select one area and read recent articles about it.",
      },
      {
        type: "paragraph",
        text: "Everyday observation is also a useful source of ideas. A student who works in a bank may notice a problem in loan recovery, and a student who invests in shares may ask why prices move sharply on some days. Such observations are often more original than titles copied from old theses.",
      },
      { type: "heading", text: "Find the gap in previous studies" },
      {
        type: "paragraph",
        text: "After selecting the area, the student should read around fifteen to twenty recent studies. Special attention should be given to the limitations and future research sections, because authors usually mention there what remains to be studied. In general, a research gap can be of four types:",
      },
      {
        type: "list",
        items: [
          "Contextual gap: the issue has been studied in other countries but not sufficiently in Nepal.",
          "Time gap: earlier studies used old data, and conditions have changed since then.",
          "Methodological gap: earlier studies used simple methods that cannot answer the question fully.",
          "Variable gap: an important factor was not included in earlier models.",
        ],
      },
      {
        type: "paragraph",
        text: "For example, Adhikari et al. (2026) examined credit risk and performance using ten commercial banks for five fiscal years. The study did not include development banks and finance companies. Therefore, a new study covering these institutions would address a clear contextual gap.",
      },
      { type: "heading", text: "Check the feasibility of the topic" },
      {
        type: "paragraph",
        text: "An interesting topic is not always a feasible one. The topic, the literature review and the design should fit together from the beginning (Creswell & Creswell, 2018). Before finalizing the title, the student should examine four practical questions. First, are the data available and accessible? Second, does the student know the required method, or can it be learned in time? Third, can the work be completed within the given period and budget? Finally, does the topic involve any ethical or confidentiality issue?",
      },
      {
        type: "paragraph",
        text: "Data availability deserves particular attention. Banks do not easily share customer-level information, whereas annual reports and macroeconomic data are public. Consequently, a student with limited time may prefer secondary data or a well-planned survey.",
      },
      { type: "heading", text: "Narrow the topic into a clear title" },
      {
        type: "paragraph",
        text: 'A broad title such as "Banking in Nepal" cannot guide a study. A good title usually states the main variables, the population and the context. The following examples show how a broad area can be narrowed:',
      },
      {
        type: "table",
        head: ["Broad area", "Researchable topic"],
        rows: [
          [
            "Bank performance",
            "Credit risk and profitability of development banks in Nepal",
          ],
          [
            "Digital banking",
            "Perceived security and continued use of mobile banking in Rupandehi",
          ],
          ["Capital market", "Herding behaviour of retail investors in NEPSE"],
          [
            "Personal finance",
            "Financial literacy and borrowing decisions of college students",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "These titles are illustrations. Students should confirm the gap through their own literature review before using a similar title.",
      },
      { type: "heading", text: "Discuss the topic with the supervisor" },
      {
        type: "paragraph",
        text: "The supervisor can identify problems that are not visible to the student. It is helpful to prepare two or three possible topics on one page, with the gap, the data source and the proposed method for each. This makes the discussion focused and saves time for both sides.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, a good thesis topic is relevant, original to a reasonable degree and feasible. It does not need to change the whole field. A small question answered carefully contributes more than a large question answered poorly. Therefore, students are encouraged to begin with reading, identify a gap, check the data and only then write the title.",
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
        kind: "book",
        authors: "Creswell, J. W., & Creswell, J. D.",
        year: "2018",
        title:
          "Research design: Qualitative, quantitative, and mixed methods approaches",
        edition: "5th ed.",
        publisher: "SAGE",
      },
    ],
  },
  {
    slug: "how-to-write-a-research-problem-for-a-thesis-proposal",
    title: "How to write a research problem for a thesis proposal",
    summary:
      "A topic says what a study is about. A research problem says what is not known, or not working, and why it matters. A five-step structure for the section supervisors most often send back.",
    date: "2026-12-23",
    tags: ["Thesis supervision", "Academic writing", "Research methods"],
    body: [
      {
        type: "paragraph",
        text: "The research problem is the foundation of a thesis proposal. The objectives, questions, hypotheses and methods all depend on it. However, many proposals describe a general topic in several pages without stating what the actual problem is. In such cases, the supervisor returns the proposal with the comment that the problem is not clear. This article explains the meaning of a research problem and presents a simple structure for writing it.",
      },
      { type: "heading", text: "Topic and problem are different" },
      {
        type: "paragraph",
        text: 'A topic tells the reader what the study is about. A research problem tells the reader what is not known, or what is not working, and why it matters. For instance, "financial literacy among college students" is a topic. The problem is that students may understand financial concepts but still fail to manage their money, and the reason for this difference is not well understood in the local context.',
      },
      {
        type: "paragraph",
        text: "According to Creswell and Creswell (2018), a problem may come from a real-life issue, from a gap in the literature, or from both. In practice, strong proposals usually connect the two. They show that people face a difficulty and that existing studies have not explained it sufficiently.",
      },
      { type: "heading", text: "A five-step structure" },
      {
        type: "paragraph",
        text: "The statement of the problem can be written in one or two pages by following five steps.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Describe the ideal situation. Explain what should normally happen. For example, financial education is expected to help students to budget, save and borrow wisely.",
          "Present the actual situation. Show what is happening in reality, supported by data or previous studies. Personal opinion alone is not sufficient.",
          "Explain the consequences. State what may happen if the problem continues and who is affected by it.",
          "Identify the gap. Summarize what earlier studies have found, and then state clearly what remains unanswered.",
          "State the purpose. End with one sentence that tells how the present study will address the gap.",
        ],
      },
      { type: "heading", text: "An example" },
      {
        type: "paragraph",
        text: "The following paragraph illustrates the structure in a short form:",
      },
      {
        type: "quote",
        text: "College students are expected to make sound financial decisions as they move towards independent life. However, many students receive limited formal education in finance and face growing financial pressure. Poor financial management at this stage may lead to unnecessary debt and stress. Previous studies have mainly measured the level of financial literacy, while less attention has been given to how knowledge is converted into behaviour. Hence, this study examines the role of financial attitude and behaviour in the relationship between financial literacy and personal financial management among college students in Rupandehi District.",
      },
      {
        type: "paragraph",
        text: "The example is based on the issue studied by Paudel (2025). It moves from the expected situation to the actual situation, then to the consequence, the gap and the purpose. In a full proposal, each claim should be supported by a citation.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "paragraph",
        text: 'Several mistakes appear repeatedly in student proposals. The first is writing a long background and calling it the problem. The second is claiming that "no study has been conducted in Nepal" without a proper search. A safer statement is that limited studies were found on the issue. The third is presenting a problem that the selected method cannot answer. For example, a small survey cannot prove the cause of a national economic problem.',
      },
      {
        type: "paragraph",
        text: 'In addition, some students write the solution as the problem. The statement "banks do not have a mobile application for farmers" already assumes the answer. It would be more appropriate to ask what difficulties farmers face in using banking services.',
      },
      { type: "heading", text: "A short checklist" },
      {
        type: "paragraph",
        text: "Before submitting the proposal, the student should be able to answer the following questions:",
      },
      {
        type: "list",
        items: [
          "Can the problem be stated in two sentences?",
          "Is there evidence that the problem exists?",
          "Who is affected by it?",
          "What is still unknown after reading previous studies?",
          "Do the objectives and research questions directly follow from the problem?",
        ],
      },
      {
        type: "paragraph",
        text: "If any answer is unclear, the statement needs revision.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, a clear research problem gives direction to the entire thesis. It should be specific, supported by evidence and connected to a gap in the literature. Writing it well takes several drafts, and this is normal. Students who invest time at this stage usually find the methodology and analysis chapters much easier to write.",
      },
    ],
    references: [
      {
        kind: "book",
        authors: "Creswell, J. W., & Creswell, J. D.",
        year: "2018",
        title:
          "Research design: Qualitative, quantitative, and mixed methods approaches",
        edition: "5th ed.",
        publisher: "SAGE",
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
    ],
  },
  {
    slug: "where-to-find-reliable-data-for-research-on-nepal",
    title: "Where to find reliable data for research on Nepal",
    summary:
      "Students often spend weeks hunting for data that is already free on official sites. A guide to NRB, the Ministry of Finance, the National Statistics Office, NEPSE and the World Bank, and the traps of fiscal years, base years and units.",
    date: "2026-12-23",
    tags: ["Data sources", "Research methods", "Nepal"],
    body: [
      {
        type: "paragraph",
        text: "Reliable data are essential for quality research. A strong method cannot correct weak data, and the conclusion of a study is only as trustworthy as its source. Many students in Nepal spend weeks searching for data, although a large amount is freely available on official websites. This article introduces the major sources of secondary data for research in economics and finance, and suggests how to use them carefully.",
      },
      { type: "heading", text: "Nepal Rastra Bank" },
      {
        type: "paragraph",
        text: [
          "Nepal Rastra Bank (NRB) is the most useful starting point for macroeconomic and banking research. Its ",
          {
            text: "Database on Nepalese Economy",
            href: "https://www.nrb.org.np/database-on-nepalese-economy/",
          },
          " provides historical time series in Excel files. The data are arranged under the real, financial, fiscal and external sectors, and then by daily, monthly, quarterly and yearly frequency. According to NRB, most annual series begin from 1975 and most monthly series from 2000 (Nepal Rastra Bank, n.d.).",
        ],
      },
      {
        type: "paragraph",
        text: [
          "In addition, NRB publishes the quarterly ",
          {
            text: "Economic Bulletin",
            href: "https://www.nrb.org.np/category/economic-bulletin/?department=red",
          },
          ", the current macroeconomic and financial situation, and monthly statistics of banks and financial institutions. These publications are suitable for studies on inflation, money supply, remittance, trade, deposits and lending.",
        ],
      },
      { type: "heading", text: "Ministry of Finance" },
      {
        type: "paragraph",
        text: "The Ministry of Finance publishes the Economic Survey every year before the budget. It covers national income, public expenditure, revenue, foreign aid and the performance of major sectors, along with statistical tables. For instance, Tandan and Paudel (2021) used data from the Economic Survey to study inflation, broad money and economic growth. Budget speeches are another useful source for research on public finance.",
      },
      { type: "heading", text: "National Statistics Office" },
      {
        type: "paragraph",
        text: "The National Statistics Office, formerly known as the Central Bureau of Statistics, is responsible for national accounts, the population census and major household surveys. Its data are suitable for research on income, consumption, employment, poverty and regional development. National accounts reports explain the methods and definitions as well, and students should read these notes before using the figures.",
      },
      { type: "heading", text: "Nepal Stock Exchange and listed companies" },
      {
        type: "paragraph",
        text: "The Nepal Stock Exchange provides information on the NEPSE index, sectoral indices, share prices and trading volume. Company-level data can be collected from the annual and quarterly reports of listed companies and banks. Paudel (2024), for example, used daily NEPSE data beginning from 1997 for forecasting the index.",
      },
      {
        type: "paragraph",
        text: "Private financial portals also provide market data in a convenient form. Nevertheless, a sample of these figures should be compared with the official source before analysis.",
      },
      { type: "heading", text: "World Bank and other international sources" },
      {
        type: "paragraph",
        text: "The World Development Indicators of the World Bank are helpful when a study compares Nepal with other countries. The Asian Development Bank and the International Monetary Fund also publish data for Nepal. The main advantage of these sources is that definitions are similar across countries.",
      },
      { type: "heading", text: "Points to consider before using the data" },
      {
        type: "paragraph",
        text: "Collecting data is only the first step. The following points require attention:",
      },
      {
        type: "list",
        items: [
          "Fiscal year: Nepal's fiscal year begins in mid-July, whereas many international series use the calendar year. The two should not be mixed without adjustment.",
          "Calendar conversion: years in Bikram Sambat need to be converted consistently. Fiscal year 2080/81 corresponds to 2023/24.",
          "Base year: real GDP and price indices are revised when the base year changes. Series with different base years should be linked before they are combined.",
          "Provisional figures: recent figures are often preliminary or revised later. The date of access should be recorded.",
          "Units: values may be in millions, in ten millions or in billions. A wrong unit can change the entire result.",
        ],
      },
      {
        type: "paragraph",
        text: "Furthermore, the original file should be saved separately, and every change should be noted. This practice allows the supervisor or a reviewer to check the work.",
      },
      { type: "heading", text: "When secondary data are not sufficient" },
      {
        type: "paragraph",
        text: "Public sources cannot answer every question. Issues such as satisfaction, attitude and lived experience need primary data through questionnaires or interviews. In such cases, secondary data can still support the background and justify the selection of the study area.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, researchers on Nepal have access to more public data than is commonly assumed. NRB, the Ministry of Finance, the National Statistics Office and NEPSE together cover most topics in economics and finance. However, careful checking of definitions, units and periods is necessary. The source of every figure should be cited so that others can verify it.",
      },
    ],
    references: [
      {
        kind: "web",
        authors: "Nepal Rastra Bank.",
        year: "n.d.",
        title: "Database on Nepalese economy",
        url: "https://www.nrb.org.np/database-on-nepalese-economy/",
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
  {
    slug: "unit-root-cointegration-and-vecm-explained",
    title:
      "Unit root, cointegration and VECM: a simple explanation with Nepalese data",
    summary:
      "Studies on GDP, inflation, remittance and trade all follow the same three steps, and many students run them without knowing why. What each step actually asks, with worked numbers from two Nepalese papers.",
    date: "2026-12-23",
    tags: ["Econometrics", "Time series", "Research methods", "Nepal"],
    body: [
      {
        type: "paragraph",
        text: "Time series data are widely used in economic research in Nepal. Studies on GDP, inflation, remittance and trade generally follow the same sequence: unit root test, cointegration test and vector error correction model (VECM). Many students run these tests in software without understanding the reason behind each step. This article explains the logic of the sequence in simple language, with examples from two studies on the Nepalese economy.",
      },
      { type: "heading", text: "Why ordinary regression is not enough" },
      {
        type: "paragraph",
        text: "Most macroeconomic variables increase over time. If two increasing variables are placed in a simple regression, the result may show a high R-squared even when there is no real relationship between them. This is known as spurious regression. For this reason, the nature of each series should be examined before any model is estimated.",
      },
      { type: "heading", text: "Step 1: Unit root test" },
      {
        type: "paragraph",
        text: "A series is stationary when its mean and variance remain stable over time. A series with a unit root is non-stationary, as it wanders without returning to a fixed level. The Augmented Dickey-Fuller (ADF) test, developed from the work of Dickey and Fuller (1979), is commonly used to check this property.",
      },
      {
        type: "paragraph",
        text: "The null hypothesis of the ADF test is that the series has a unit root. Therefore, a p-value below 0.05 suggests that the series is stationary. If a variable becomes stationary after the first difference, it is called integrated of order one, or I(1). In the study by Panday and Paudel (2025), GDP, capital formation, electricity consumption and petroleum consumption were all found to be I(1).",
      },
      { type: "heading", text: "Step 2: Cointegration test" },
      {
        type: "paragraph",
        text: "Two or more variables may be non-stationary individually but still move together in the long run. Engle and Granger (1987) described such variables as cointegrated. In simple words, the variables may separate for a short time, but an economic force brings them back together.",
      },
      {
        type: "paragraph",
        text: "The Johansen (1988) approach is suitable when there are more than two variables. It provides the trace test and the maximum eigenvalue test. If the test statistic is greater than the critical value, the null hypothesis is rejected. In Panday and Paudel (2025), the trace statistic was 52.30 against the critical value of 47.86. This indicated one long-run relationship among the four variables.",
      },
      { type: "heading", text: "Step 3: Vector error correction model" },
      {
        type: "paragraph",
        text: "When cointegration exists, the VECM is applied to study short-run changes and long-run adjustment together. The most important part is the error correction term. For the adjusting variable, it is expected to be negative and statistically significant. Its size shows how quickly the system returns to equilibrium.",
      },
      {
        type: "paragraph",
        text: "Two Nepalese examples show the interpretation:",
      },
      {
        type: "table",
        head: [
          "Study",
          "Adjusting variable",
          "Error correction term",
          "Meaning",
        ],
        rows: [
          [
            "Panday and Paudel (2025)",
            "Capital formation",
            "-0.25",
            "About 25% of the gap is corrected each year",
          ],
          [
            "Tandan and Paudel (2021)",
            "GDP",
            "-0.05",
            "About 5% of the gap is corrected each year",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Hence, the adjustment was much slower in the second case. A shock to inflation or money supply may influence growth for many years.",
      },
      { type: "heading", text: "What if there is no cointegration?" },
      {
        type: "paragraph",
        text: "If the variables are I(1) but not cointegrated, a vector autoregression in first differences is generally used. If some variables are I(0) and others are I(1), the autoregressive distributed lag (ARDL) model is often more appropriate. However, ARDL is not suitable when any variable is I(2).",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "paragraph",
        text: "Students should be careful about the following points. First, the lag length should be selected through criteria such as AIC or SC, because the results may change with different lags. Second, diagnostic tests for autocorrelation, heteroscedasticity and normality should be reported. Third, structural breaks such as the earthquake or the pandemic may affect the results. Finally, cointegration indicates a long-run association and does not prove that one variable causes another.",
      },
      {
        type: "paragraph",
        text: "Moreover, annual data for Nepal usually provide only forty to fifty observations. The number of variables and lags should therefore be kept small.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, the three steps answer three different questions. The unit root test examines the nature of each series, the cointegration test examines whether the series share a long-run relationship, and the VECM examines how they return to it. When this logic is clear, the software output becomes much easier to interpret.",
      },
    ],
    references: [
      {
        authors: "Dickey, D. A., & Fuller, W. A.",
        year: "1979",
        title:
          "Distribution of the estimators for autoregressive time series with a unit root",
        source: "Journal of the American Statistical Association",
        volume: "74",
        issue: "366",
        pages: "427–431",
      },
      {
        authors: "Engle, R. F., & Granger, C. W. J.",
        year: "1987",
        title:
          "Co-integration and error correction: Representation, estimation, and testing",
        source: "Econometrica",
        volume: "55",
        issue: "2",
        pages: "251–276",
        url: "https://www.jstor.org/stable/1913236",
      },
      {
        authors: "Johansen, S.",
        year: "1988",
        title: "Statistical analysis of cointegration vectors",
        source: "Journal of Economic Dynamics and Control",
        volume: "12",
        issue: "2–3",
        pages: "231–254",
      },
      {
        authors: "Panday, S., & Paudel, S.",
        year: "2025",
        title:
          "Role of energy consumption on economic growth: Evidence from Nepal",
        source: "The Lumbini Journal of Business and Economics",
        volume: "13",
        issue: "2",
        pages: "167–181",
        url: "https://doi.org/10.3126/ljbe.v13i2.82930",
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
  {
    slug: "arima-modelling-step-by-step",
    title: "ARIMA modelling step by step: from raw index to forecast",
    summary:
      "Six steps for building an ARIMA model, using the NEPSE index as the worked example. The last step, testing the forecast on unseen data, is the one student research most often skips.",
    date: "2026-12-23",
    tags: ["Time series", "Forecasting", "NEPSE", "Research methods"],
    body: [
      {
        type: "paragraph",
        text: "Forecasting is an important part of financial and economic analysis. Among the available methods, the autoregressive integrated moving average (ARIMA) model remains popular because it is simple and requires only one variable. The approach was made popular by Box and Jenkins and is still taught in most time series courses (Box et al., 2015). This article presents the process in six steps, using the NEPSE index as an example.",
      },
      { type: "heading", text: "Understanding the notation" },
      {
        type: "paragraph",
        text: "An ARIMA model is written as ARIMA(p, d, q). Here, p is the number of past values, d is the number of times the series is differenced, and q is the number of past errors. For instance, ARIMA(2,1,1) uses two past values, one difference and one past error. This was the model selected by Paudel (2024) for the daily NEPSE index.",
      },
      { type: "heading", text: "Step 1: Plot and prepare the data" },
      {
        type: "paragraph",
        text: "The analysis should begin with a graph. A graph shows the trend, sudden jumps and missing values, which may not be visible in a table. Financial series are generally converted into natural logarithms, because the first difference of the log is close to the percentage change.",
      },
      {
        type: "paragraph",
        text: "Trading days also need attention. NEPSE does not operate on public holidays, and therefore the observations are not equally spaced in calendar time. A common solution is to use trading days only.",
      },
      { type: "heading", text: "Step 2: Check stationarity" },
      {
        type: "paragraph",
        text: "ARIMA requires a stationary series. The Augmented Dickey-Fuller test is used to examine this condition. In Paudel (2024), the index in its original form was found to be non-stationary, and the first difference of the log index was used. Thus, the value of d was one. Taking more differences than necessary should be avoided, as it adds noise to the data.",
      },
      { type: "heading", text: "Step 3: Identify possible models" },
      {
        type: "paragraph",
        text: "The autocorrelation function (ACF) and partial autocorrelation function (PACF) help to suggest the values of q and p. In real data, these graphs rarely give one clear answer. Hence, the researcher should prepare a short list of possible models instead of depending on a single one.",
      },
      { type: "heading", text: "Step 4: Estimate and compare" },
      {
        type: "paragraph",
        text: "Each model on the list is then estimated. The models are compared by using information criteria such as AIC and BIC, where a lower value is better. These criteria reward good fit but penalize unnecessary parameters. When two models perform almost equally, the simpler one is preferred.",
      },
      { type: "heading", text: "Step 5: Check the residuals" },
      {
        type: "paragraph",
        text: "The residuals of a good model should behave like random noise. The Ljung-Box test is commonly applied for this purpose. If the p-value is above 0.05, there is no strong evidence of remaining autocorrelation. If a pattern remains, the model should be revised.",
      },
      {
        type: "paragraph",
        text: "In stock market data, the variance of the residuals often changes over time. Calm periods are followed by volatile periods. In such a case, ARIMA may be combined with a GARCH model.",
      },
      { type: "heading", text: "Step 6: Forecast and evaluate" },
      {
        type: "paragraph",
        text: "This step is frequently missing in student research. A model that fits past data well does not necessarily forecast well. Therefore, the data should be divided into two parts. The first part, for example 80 per cent, is used to estimate the model. The remaining part is used to test the forecast.",
      },
      {
        type: "paragraph",
        text: "The accuracy is measured through indicators such as the root mean squared error (RMSE) and the mean absolute error (MAE). Furthermore, the result should be compared with a simple benchmark, such as the assumption that tomorrow's value will be equal to today's value (Hyndman & Athanasopoulos, 2021). For stock indices, this simple benchmark is surprisingly difficult to beat.",
      },
      { type: "heading", text: "Limitations of the model" },
      {
        type: "paragraph",
        text: "ARIMA has certain limitations. It cannot include the effect of news, policy changes or other variables. It assumes a linear relationship, whereas financial markets often show non-linear behaviour. It is also more suitable for short-term forecasting than for long-term prediction. These limitations should be stated openly in the thesis.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, ARIMA is a suitable first model for students who wish to learn time series forecasting. The six steps are preparation, stationarity testing, identification, estimation, diagnostic checking and evaluation. Among these, the final step deserves more attention than it usually receives. A forecast should be judged by its performance on unseen data and not only by its fit to the past.",
      },
      {
        type: "note",
        text: "This article is prepared for educational purposes and should not be taken as investment advice.",
      },
    ],
    references: [
      {
        kind: "book",
        authors:
          "Box, G. E. P., Jenkins, G. M., Reinsel, G. C., & Ljung, G. M.",
        year: "2015",
        title: "Time series analysis: Forecasting and control",
        edition: "5th ed.",
        publisher: "Wiley",
      },
      {
        kind: "book",
        authors: "Hyndman, R. J., & Athanasopoulos, G.",
        year: "2021",
        title: "Forecasting: Principles and practice",
        edition: "3rd ed.",
        publisher: "OTexts",
        url: "https://otexts.com/fpp3/",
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
    ],
  },
  {
    slug: "what-the-hurst-exponent-tells-us-about-a-stock-market",
    title: "What the Hurst exponent tells us about a stock market",
    summary:
      "One number that measures whether a market has memory. What the value means, where it came from, and why NEPSE shows that a single number is not enough.",
    date: "2026-12-23",
    tags: ["Market efficiency", "NEPSE", "Econometrics", "Investors"],
    body: [
      {
        type: "paragraph",
        text: "Investors often ask whether a rising market will continue to rise. In academic terms, this question is about memory. If past movements have some influence on future movements, the market has memory. If they do not, the market behaves like a random walk. The Hurst exponent is a single number that helps to measure this property. This article explains its meaning in simple language and discusses the evidence from the Nepal Stock Exchange (NEPSE).",
      },
      { type: "heading", text: "Origin of the concept" },
      {
        type: "paragraph",
        text: "The idea did not come from finance. Harold Edwin Hurst was a hydrologist who studied the long-term flow of the River Nile in connection with reservoir storage (Hurst, 1951). He observed that high-flow years tended to be followed by high-flow years, and low-flow years by low-flow years. Later, researchers applied the same idea to climate, medicine and financial markets.",
      },
      { type: "heading", text: "Interpreting the value" },
      {
        type: "paragraph",
        text: "The Hurst exponent, denoted by H, generally lies between 0 and 1. The interpretation for a return series is given below.",
      },
      {
        type: "table",
        head: ["Value of H", "Behaviour", "Simple meaning"],
        rows: [
          ["Around 0.5", "Random", "Past movements give no useful information"],
          [
            "Above 0.5",
            "Persistent",
            "A movement tends to continue in the same direction",
          ],
          ["Below 0.5", "Anti-persistent", "A movement tends to reverse"],
        ],
      },
      {
        type: "paragraph",
        text: "The distance from 0.5 is also important. A value of 0.52 is very close to random behaviour, whereas a value of 0.70 suggests strong persistence. In addition, the estimate should be reported with a confidence interval, because a small sample may produce a value above 0.5 by chance.",
      },
      { type: "heading", text: "Relation with market efficiency" },
      {
        type: "paragraph",
        text: "The efficient market hypothesis states that prices reflect available information (Fama, 1970). In its weak form, past prices cannot be used to earn abnormal returns. Accordingly, an H value near 0.5 is consistent with weak-form efficiency. A value far from 0.5 indicates that some pattern remains in the series.",
      },
      {
        type: "paragraph",
        text: "However, a pattern does not guarantee profit. Transaction costs, taxes and low liquidity may remove any advantage. Hence, inefficiency in the statistical sense and profitability in the practical sense should be treated as separate issues.",
      },
      { type: "heading", text: "Why one number may not be enough" },
      {
        type: "paragraph",
        text: "A single H value assumes that small and large price movements behave in the same way. In reality, a market may be calm for months and then change suddenly. To address this issue, Kantelhardt et al. (2002) developed multifractal detrended fluctuation analysis (MFDFA). This method provides a set of values, known as the generalized Hurst exponent, for fluctuations of different sizes.",
      },
      {
        type: "paragraph",
        text: "If the value remains almost the same for all sizes, the series is monofractal. If it changes considerably, the series is multifractal, and its behaviour is more complex.",
      },
      { type: "heading", text: "Evidence from NEPSE" },
      {
        type: "paragraph",
        text: "Paudel (2026) applied MFDFA to 6,298 daily observations of the NEPSE index from July 1997 to March 2024. The standard Hurst exponent was approximately 0.55, which suggests weak persistence. Nevertheless, the generalized exponent ranged from about 0.90 for small fluctuations to about 0.46 for large fluctuations.",
      },
      {
        type: "paragraph",
        text: "The findings show that small movements in NEPSE tend to continue, while large movements do not. Therefore, a conclusion based only on the average value of 0.55 would hide an important feature of the market. The study further indicates that the behaviour of the market changes over time. A value calculated for one period should not be assumed to hold for another.",
      },
      { type: "heading", text: "Practical implications" },
      {
        type: "paragraph",
        text: "For investors, the Hurst exponent is useful for understanding the nature of the market, but it is not a buying or selling signal. For regulators, a change in the exponent over time may indicate a change in market conditions. For students, it offers an interesting topic, as the calculation can be done with free software such as Python or R.",
      },
      {
        type: "paragraph",
        text: "Three precautions are necessary while using it. First, returns should be used instead of prices. Second, the sample should be sufficiently long, preferably covering several years of daily data. Third, the results may differ with the method and the selected scales, so these details should be clearly reported.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, the Hurst exponent provides a simple way to examine memory in a stock market. A value near 0.5 suggests randomness, while a value away from 0.5 suggests a pattern. In the case of NEPSE, the evidence shows that one number is not sufficient, as small and large movements behave differently.",
      },
      {
        type: "note",
        text: "This article is prepared for educational purposes and should not be taken as investment advice.",
      },
    ],
    references: [
      {
        authors: "Fama, E. F.",
        year: "1970",
        title:
          "Efficient capital markets: A review of theory and empirical work",
        source: "The Journal of Finance",
        volume: "25",
        issue: "2",
        pages: "383–417",
      },
      {
        authors: "Hurst, H. E.",
        year: "1951",
        title: "Long-term storage capacity of reservoirs",
        source: "Transactions of the American Society of Civil Engineers",
        volume: "116",
        issue: "1",
        pages: "770–799",
        url: "https://doi.org/10.1061/TACEAT.0006518",
      },
      {
        authors:
          "Kantelhardt, J. W., Zschiegner, S. A., Koscielny-Bunde, E., Havlin, S., Bunde, A., & Stanley, H. E.",
        year: "2002",
        title:
          "Multifractal detrended fluctuation analysis of nonstationary time series",
        source: "Physica A: Statistical Mechanics and its Applications",
        volume: "316",
        issue: "1–4",
        pages: "87–114",
        url: "https://doi.org/10.1016/S0378-4371(02)01383-3",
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
    ],
  },
  {
    slug: "common-backtesting-mistakes-in-trading-strategy-research",
    title: "Common backtesting mistakes in trading strategy research",
    summary:
      "A careless backtest can make a poor strategy look excellent. Six mistakes that flatter a result, a checklist before trusting one, and what a NEPSE study showed under sensitivity testing.",
    date: "2026-12-23",
    tags: ["Backtesting", "Trading strategy", "NEPSE", "Research methods"],
    body: [
      {
        type: "paragraph",
        text: "Backtesting is the process of testing a trading strategy on past data. It has become popular among investors and students, as programming tools such as Python are freely available. A backtest can protect an investor from a poor strategy. On the other hand, a careless backtest can make a poor strategy look excellent. This article discusses the common mistakes in backtesting and suggests how to avoid them, with reference to the Nepalese stock market.",
      },
      { type: "heading", text: "Mistake 1: Overfitting the strategy" },
      {
        type: "paragraph",
        text: "Overfitting occurs when the rules are adjusted again and again until the past result looks attractive. The strategy then describes the noise of the past instead of a real pattern. Bailey et al. (2014) showed that high simulated performance is easy to achieve after testing a relatively small number of alternative settings. Moreover, they argued that the number of settings tried should be disclosed, because the reader cannot judge the result without it.",
      },
      {
        type: "paragraph",
        text: "To reduce this problem, the rules should be based on a clear reason, and the number of parameters should be small. The researcher should also keep a record of every setting that was tested.",
      },
      { type: "heading", text: "Mistake 2: Using future information" },
      {
        type: "paragraph",
        text: "This mistake is known as look-ahead bias. It happens when the strategy uses information that was not available at the time of the trade. For example, a rule may use today's closing price to generate a signal and assume that the purchase was made at the same closing price. In practice, the trade could only be made afterwards. A simple solution is to generate the signal on one day and execute the trade on the next.",
      },
      { type: "heading", text: "Mistake 3: Ignoring transaction costs" },
      {
        type: "paragraph",
        text: "Broker commission, regulatory fees, taxes and the difference between the expected and actual price reduce the return. The effect is larger when the strategy trades frequently. In NEPSE, many shares have low trading volume, and a large order may itself change the price. Hence, a backtest without costs shows only the theoretical return.",
      },
      { type: "heading", text: "Mistake 4: Survivorship bias" },
      {
        type: "paragraph",
        text: "If only the companies that are listed today are included, those that failed, merged or were delisted are missing. The result then appears better than what an investor would have experienced. This issue is particularly relevant in Nepal, where many banks and financial institutions have merged. The sample should include the companies that existed at each point in time.",
      },
      { type: "heading", text: "Mistake 5: Testing on the same data" },
      {
        type: "paragraph",
        text: "A strategy should not be developed and evaluated on the same data. The data should be divided into two periods. The first period is used to develop the rules, and the second is used only once to test them. If the performance falls sharply in the second period, the strategy is probably overfitted.",
      },
      { type: "heading", text: "Mistake 6: Reporting only the total return" },
      {
        type: "paragraph",
        text: "A high return may come with a very high risk. Therefore, a report should also include the Sharpe ratio, the maximum drawdown and the number of trades, along with a comparison with the buy-and-hold approach. The maximum drawdown shows the largest fall from a peak, and it indicates whether an investor could realistically continue with the strategy.",
      },
      { type: "heading", text: "An example from NEPSE" },
      {
        type: "paragraph",
        text: "Poudel and Paudel (2025) tested a rule-based strategy on the NEPSE index. The strategy recorded annual growth of 14.38 per cent, against 11.47 per cent for buy and hold. When the settings were changed in one sensitivity test, the growth fell to 9.91 per cent, although the drawdown remained much lower than that of the market.",
      },
      {
        type: "paragraph",
        text: "This example shows the importance of sensitivity analysis. The main result alone would have given an incomplete picture. The study also had limitations. It used the index instead of tradable shares, and it applied a simple adjustment of 0.25 per cent for execution. Such limitations should be considered before any practical use.",
      },
      { type: "heading", text: "A checklist before trusting a backtest" },
      {
        type: "list",
        items: [
          "Are the rules clear and based on a logical reason?",
          "Is the number of tested settings reported?",
          "Is every signal based only on past information?",
          "Are all costs included?",
          "Was the strategy tested on unseen data?",
          "Is risk reported along with return?",
        ],
      },
      {
        type: "paragraph",
        text: 'If the answer to any of these is "no", the result should be interpreted with caution.',
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, the purpose of backtesting is to find the weakness of a strategy and not to prove its strength. A result that looks too good usually needs more checking. Honest reporting of costs, failed settings and limitations makes the research more useful for both investors and scholars.",
      },
      {
        type: "note",
        text: "This article is prepared for educational purposes and should not be taken as investment advice.",
      },
    ],
    references: [
      {
        authors:
          "Bailey, D. H., Borwein, J. M., López de Prado, M., & Zhu, Q. J.",
        year: "2014",
        title:
          "Pseudo-mathematics and financial charlatanism: The effects of backtest overfitting on out-of-sample performance",
        source: "Notices of the American Mathematical Society",
        volume: "61",
        issue: "5",
        pages: "458–471",
        url: "https://doi.org/10.1090/noti1105",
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
    ],
  },
  {
    slug: "fixed-effects-or-random-effects-panel-data",
    title: "Fixed effects or random effects? Choosing a panel data model",
    summary:
      "Many students run the Hausman test without knowing what it examines. What separates the two models, a three-step selection procedure, and a worked example from ten Nepalese commercial banks.",
    date: "2026-12-23",
    tags: ["Panel data", "Econometrics", "Banking", "Research methods"],
    body: [
      {
        type: "paragraph",
        text: "Panel data are common in finance research in Nepal. When a study collects the annual data of several banks for several years, the dataset becomes a panel. Students then face a frequent question: should the fixed effects or the random effects model be used? Many follow the Hausman test without understanding what it examines. This article explains the difference between the models and presents a simple procedure for selecting one.",
      },
      { type: "heading", text: "What is panel data?" },
      {
        type: "paragraph",
        text: "Panel data combine two dimensions, namely cross-section and time. For instance, ten banks observed for five years give fifty observations. The main advantage is that the researcher can study differences between banks and changes within each bank at the same time. It also provides more observations than a single year of data.",
      },
      { type: "heading", text: "Three basic models" },
      {
        type: "paragraph",
        text: "Pooled OLS treats all observations as if they came from one group. It ignores the fact that each bank has its own characteristics, such as management quality, history and culture. If these characteristics matter, the results may be misleading.",
      },
      {
        type: "paragraph",
        text: "The fixed effects model gives each bank its own intercept. It controls for all characteristics that do not change over time, even when they cannot be measured. However, it cannot estimate the effect of a variable that remains constant, such as the type of ownership in a short period.",
      },
      {
        type: "paragraph",
        text: "The random effects model treats the bank-specific differences as random. It uses both within-bank and between-bank variation, and it can include variables that do not change over time. It is more efficient, but it depends on one important assumption. The bank-specific effects must not be correlated with the explanatory variables.",
      },
      { type: "heading", text: "The key question" },
      {
        type: "paragraph",
        text: "The choice depends mainly on this assumption. Suppose that a bank with better management has both fewer bad loans and higher profit. Management quality is not in the model, but it is related to an explanatory variable. In this situation, the random effects estimates would be biased, and fixed effects would be more appropriate.",
      },
      { type: "heading", text: "A simple selection procedure" },
      {
        type: "list",
        ordered: true,
        items: [
          "Compare pooled OLS with fixed effects. The redundant fixed effects test, or F-test, is used. A p-value below 0.05 suggests that bank-specific effects exist, and pooled OLS is not suitable.",
          "Compare pooled OLS with random effects. The Breusch-Pagan Lagrange multiplier test is used. A p-value below 0.05 supports random effects over pooled OLS.",
          "Compare fixed effects with random effects. The test proposed by Hausman (1978) is used. The null hypothesis is that the random effects model is appropriate. A p-value below 0.05 leads to its rejection, and fixed effects is generally preferred.",
        ],
      },
      {
        type: "paragraph",
        text: "Baltagi (2024) notes that a rejection indicates misspecification of the random effects model and should not be treated as an automatic endorsement of fixed effects. Thus, the test result should be considered along with theory and the nature of the data.",
      },
      { type: "heading", text: "An example from Nepalese banks" },
      {
        type: "paragraph",
        text: "Adhikari et al. (2026) studied credit risk and the performance of ten commercial banks for five fiscal years. The redundant fixed effects test rejected pooled OLS for both return on assets and return on equity. The p-values of the Hausman test were 0.5755 and 0.0757, respectively. As both were above 0.05, the random effects model was selected.",
      },
      {
        type: "paragraph",
        text: "The second value is close to the threshold. In such a case, it is good practice to estimate both models and compare the coefficients. If the signs and significance are similar, the conclusion becomes more convincing.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "paragraph",
        text: "The first mistake is reporting only the selected model without showing the tests. The second is ignoring diagnostic issues such as heteroscedasticity and autocorrelation, for which robust standard errors are often required. The third is using a large number of variables with a very small panel. Finally, some studies interpret the results as proof of cause and effect, whereas panel models mainly show association unless the research design supports a stronger claim.",
      },
      {
        type: "paragraph",
        text: "Furthermore, when past profit affects present profit, a static model may not be sufficient. A dynamic panel model may be considered, although it generally requires a larger number of banks.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, fixed effects and random effects are based on different assumptions about unobserved characteristics. The Hausman test is a helpful guide, but it does not replace careful thinking. Students are encouraged to report all the tests, explain the reason for their choice and check whether the main findings remain the same under both models.",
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
        kind: "chapter",
        authors: "Baltagi, B. H.",
        year: "2024",
        title: "Hausman's specification test for panel data: Practical tips",
        container: "Essays in honor of Subal Kumbhakar",
        publisher: "Emerald",
        url: "https://doi.org/10.1108/S0731-905320240000046002",
      },
      {
        authors: "Hausman, J. A.",
        year: "1978",
        title: "Specification tests in econometrics",
        source: "Econometrica",
        volume: "46",
        issue: "6",
        pages: "1251–1271",
        url: "https://doi.org/10.2307/1913827",
      },
    ],
  },
  {
    slug: "pls-sem-or-regression-which-does-your-survey-need",
    title: "PLS-SEM or regression: which one does your survey need?",
    summary:
      "Some students use regression because it is familiar, others use PLS-SEM because it is popular. The decision should follow the research question. A side-by-side comparison and when each one fits.",
    date: "2026-12-23",
    tags: ["PLS-SEM", "Survey research", "Research methods"],
    body: [
      {
        type: "paragraph",
        text: "Questionnaire surveys are widely used in management research in Nepal. After collecting the responses, students need to decide how to analyse them. Some use multiple regression because it is familiar, while others use partial least squares structural equation modelling (PLS-SEM) because it is popular. The decision should depend on the research question and not on the trend. This article compares the two methods and suggests when each is appropriate.",
      },
      { type: "heading", text: "Multiple regression" },
      {
        type: "paragraph",
        text: "Multiple regression examines the effect of several independent variables on one dependent variable. In survey research, the items of each construct are usually averaged into a single score, and these scores are entered into the model.",
      },
      {
        type: "paragraph",
        text: "For example, Belbase and Paudel (2023) used regression to examine how personalization, ease of use, cost and security affected the satisfaction of e-banking customers. The model had one dependent variable and direct effects only. Hence, regression was sufficient to answer the question.",
      },
      { type: "heading", text: "PLS-SEM" },
      {
        type: "paragraph",
        text: "PLS-SEM examines several relationships at the same time. A variable can be an outcome in one part of the model and a predictor in another. This feature makes the method suitable for studying mediation.",
      },
      {
        type: "paragraph",
        text: "In addition, PLS-SEM does not treat all questionnaire items equally. It estimates how strongly each item represents its construct. In simple words, it evaluates the quality of the measurement and the relationships between the constructs.",
      },
      {
        type: "paragraph",
        text: "Paudel (2025) used this method to study financial literacy, attitude, behaviour and personal financial management among 500 college students. Financial behaviour was influenced by literacy and attitude, and it also influenced financial management. Such a chain of relationships cannot be shown in one ordinary regression equation.",
      },
      { type: "heading", text: "Comparison of the two methods" },
      {
        type: "table",
        head: ["Basis", "Multiple regression", "PLS-SEM"],
        rows: [
          [
            "Dependent variables",
            "One in each model",
            "Several in the same model",
          ],
          [
            "Mediation",
            "Needs separate steps or additional tools",
            "Tested directly",
          ],
          [
            "Questionnaire items",
            "Usually averaged",
            "Weighted by contribution",
          ],
          ["Measurement quality", "Checked separately", "Part of the analysis"],
          ["Common software", "SPSS, R, Stata", "SmartPLS, R"],
          ["Ease of learning", "Easier", "Moderate"],
        ],
      },
      { type: "heading", text: "When should each be used?" },
      {
        type: "paragraph",
        text: "Regression is appropriate when the model has one outcome, the relationships are direct and the variables are observed or measured by simple scores. It is also a good choice for beginners, since the result is easy to explain.",
      },
      {
        type: "paragraph",
        text: "PLS-SEM is appropriate when the study has latent constructs measured by several items, includes mediation or moderation, and has a relatively complex model. According to Hair et al. (2019), the choice should be justified by the research objective, the model and the data. A small sample alone is a weak justification. A poor sample does not become a good one because of the software.",
      },
      {
        type: "paragraph",
        text: "When the main aim is to confirm a well-established theory, covariance-based SEM may be more suitable than PLS-SEM.",
      },
      { type: "heading", text: "What to report in PLS-SEM" },
      {
        type: "paragraph",
        text: "Many student reports present only the path diagram. However, the results should be reported in two stages (Hair et al., 2019).",
      },
      {
        type: "list",
        items: [
          "Measurement model: indicator loadings of about 0.70 or higher, reliability, average variance extracted of at least 0.50, and discriminant validity through the HTMT ratio.",
          "Structural model: collinearity, path coefficients with bootstrapped significance, R-squared values and predictive relevance.",
        ],
      },
      {
        type: "paragraph",
        text: "The structural model should be interpreted only after the measurement model is found to be satisfactory.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "paragraph",
        text: "The first mistake is drawing a complex model without theory. Every arrow should have a reason supported by literature. The second is deleting many items only to improve the statistics, which may change the meaning of the construct. The third is claiming cause and effect from data collected at one point in time. Moreover, neither method can correct a poorly designed questionnaire or a careless survey.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, neither method is superior in every situation. Regression is suitable for simple and direct relationships, whereas PLS-SEM is suitable for models with several constructs and mediation. Students should first draw their conceptual framework and then ask which method can test it fully. If a simple method answers the question, there is no need to use a complex one.",
      },
    ],
    references: [
      {
        authors: "Belbase, N., & Paudel, S.",
        year: "2023",
        title: "Impact of e-banking on customer satisfaction",
        source: "International Journal of Management and Commerce",
        volume: "5",
        issue: "1",
        pages: "25–31",
        url: "https://www.managementjournal.in/assets/archives/2023/vol5issue1/5004-506.pdf",
      },
      {
        authors: "Hair, J. F., Risher, J. J., Sarstedt, M., & Ringle, C. M.",
        year: "2019",
        title: "When to use and how to report the results of PLS-SEM",
        source: "European Business Review",
        volume: "31",
        issue: "1",
        pages: "2–24",
        url: "https://doi.org/10.1108/EBR-11-2018-0203",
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
    ],
  },
  {
    slug: "how-to-conduct-a-bibliometric-analysis-with-vosviewer",
    title: "How to conduct a bibliometric analysis with VOSviewer",
    summary:
      "Six steps for mapping a field when there are too many articles to read. What the software does, what it cannot do, and why the interpretation is the real contribution.",
    date: "2026-12-23",
    tags: [
      "Bibliometrics",
      "VOSviewer",
      "Literature review",
      "Research methods",
    ],
    body: [
      {
        type: "paragraph",
        text: "The number of research articles is increasing rapidly in every field. It is difficult for a researcher to read all of them and understand how the field has developed. Bibliometric analysis addresses this problem by studying publications, citations and keywords in a systematic way. It has become popular in business research because databases and software are easily available (Donthu et al., 2021). This article presents the main steps for beginners by using VOSviewer.",
      },
      { type: "heading", text: "What does bibliometric analysis do?" },
      {
        type: "paragraph",
        text: "Bibliometric analysis has two main parts. Performance analysis identifies the leading authors, journals, countries and the growth of publications. Science mapping shows how topics, authors and publications are connected.",
      },
      {
        type: "paragraph",
        text: "It is different from a systematic literature review. A systematic review examines the content of a limited number of studies in depth, whereas a bibliometric study examines the structure of a larger body of literature. Therefore, it does not show whether the findings of individual studies are correct.",
      },
      { type: "heading", text: "Step 1: Define the objective" },
      {
        type: "paragraph",
        text: "The study should begin with clear questions. For example, how has the field grown? Which countries contribute the most? What are the major themes, and which areas remain underexplored? These questions determine the type of analysis required.",
      },
      { type: "heading", text: "Step 2: Select the database and keywords" },
      {
        type: "paragraph",
        text: "Scopus and Web of Science are the common databases. Keywords should be selected after reading some important articles, and similar terms should be combined with OR. The full search string, the date of search and the filters should be recorded, so that another researcher can repeat the process.",
      },
      { type: "heading", text: "Step 3: Screen the records" },
      {
        type: "paragraph",
        text: "All records obtained from the search are not relevant. Duplicates and unrelated documents should be removed according to clear criteria. The PRISMA 2020 flow diagram is commonly used to report this process (Page et al., 2021). For instance, Paudel et al. (2026) retrieved 835 records on green finance, digital transformation and ESG, and retained 121 articles after screening.",
      },
      { type: "heading", text: "Step 4: Clean the data" },
      {
        type: "paragraph",
        text: 'The same keyword may appear in different forms, such as "ESG" and "environmental, social and governance". If these are not combined, the map will show them as separate topics. VOSviewer allows the use of a thesaurus file for merging such terms. This step takes time, but it strongly affects the quality of the result.',
      },
      { type: "heading", text: "Step 5: Create the map in VOSviewer" },
      {
        type: "paragraph",
        text: [
          {
            text: "VOSviewer",
            href: "https://www.vosviewer.com",
          },
          " is a free program developed by van Eck and Waltman (2010). The basic process is as follows:",
        ],
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Export the records from the database with full details, including abstracts and cited references.",
          "Open VOSviewer and choose to create a map based on bibliographic data.",
          "Select the exported file and the type of analysis.",
          "Set the minimum threshold, such as the number of times a keyword must appear.",
          "Review the list of selected items and produce the map.",
        ],
      },
      {
        type: "paragraph",
        text: "The following types of analysis are frequently used:",
      },
      {
        type: "table",
        head: ["Analysis", "What it shows"],
        rows: [
          [
            "Co-authorship",
            "Collaboration among authors, institutions or countries",
          ],
          ["Keyword co-occurrence", "Major themes of the field"],
          ["Co-citation", "Intellectual foundation of the field"],
          [
            "Bibliographic coupling",
            "Current research groups with similar references",
          ],
        ],
      },
      { type: "heading", text: "Step 6: Interpret the result" },
      {
        type: "paragraph",
        text: "In the network map, a larger circle generally represents a more frequent item, a line represents a link, and a colour represents a cluster. However, the software does not explain the meaning of a cluster. The researcher should read the main articles in each cluster and then give it a suitable name. This interpretation is the real contribution of the study.",
      },
      { type: "heading", text: "Common mistakes" },
      {
        type: "paragraph",
        text: "Many beginners present attractive maps with little discussion. Others change the threshold several times without reporting it. Some use a very broad search string, which brings unrelated articles into the dataset. In addition, a high number of citations is sometimes taken as proof of quality, although older articles naturally have more time to receive citations.",
      },
      {
        type: "paragraph",
        text: "Using a single database is another limitation. Research published in Nepalese journals may not be indexed in Scopus or Web of Science. Hence, a bibliometric study may underestimate the contribution of local scholars, and this should be mentioned in the limitations.",
      },
      { type: "heading", text: "Conclusion" },
      {
        type: "paragraph",
        text: "In conclusion, bibliometric analysis helps researchers to understand the growth, structure and gaps of a field. VOSviewer makes the technical part simple, but the quality of the study depends on the search strategy, data cleaning and interpretation. For MPhil and PhD students, it can be a useful first step before writing a detailed literature review.",
      },
    ],
    references: [
      {
        authors:
          "Donthu, N., Kumar, S., Mukherjee, D., Pandey, N., & Lim, W. M.",
        year: "2021",
        title:
          "How to conduct a bibliometric analysis: An overview and guidelines",
        source: "Journal of Business Research",
        volume: "133",
        pages: "285–296",
        url: "https://doi.org/10.1016/j.jbusres.2021.04.070",
      },
      {
        authors:
          "Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T. C., Mulrow, C. D., Shamseer, L., Tetzlaff, J. M., Akl, E. A., Brennan, S. E., Chou, R., Glanville, J., Grimshaw, J. M., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E. W., Mayo-Wilson, E., McDonald, S., . . . Moher, D.",
        year: "2021",
        title:
          "The PRISMA 2020 statement: An updated guideline for reporting systematic reviews",
        source: "BMJ",
        volume: "372",
        pages: "Article n71",
        url: "https://doi.org/10.1136/bmj.n71",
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
        authors: "van Eck, N. J., & Waltman, L.",
        year: "2010",
        title:
          "Software survey: VOSviewer, a computer program for bibliometric mapping",
        source: "Scientometrics",
        volume: "84",
        issue: "2",
        pages: "523–538",
        url: "https://doi.org/10.1007/s11192-009-0146-3",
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
    .map((b) => {
      switch (b.type) {
        case "list":
          return b.items.join(" ");
        case "table":
          return [...b.head, ...b.rows.flat()].join(" ");
        case "paragraph":
          return typeof b.text === "string"
            ? b.text
            : b.text.map((s) => (typeof s === "string" ? s : s.text)).join("");
        default:
          return b.text;
      }
    })
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

/**
 * Every statistic on /swedish-language-statistics, grouped by the question
 * it answers. The page renders straight from this file, so a figure, its
 * source and its anchor can never drift apart.
 *
 * Rules for adding a stat (see the Methodology section on the page):
 *   - primary sources only: the body that produced the number
 *   - the figure must be visible on the linked page
 *   - quote the source's own rounding and reference year
 *   - never change an `id` once published — people link to it
 */

export type Source = {
  /** Official name of the organisation that produced the number. */
  publisher: string;
  /** Report or page title, when the publisher alone is ambiguous. */
  title?: string;
  url: string;
  /** Publication date or reference year, as the source states it. */
  date: string;
};

export type Stat = {
  /** Stable anchor. Never change once published — people link to it. */
  id: string;
  /** The number, exactly as the source rounds it. */
  figure: string;
  /** One quotable sentence completing the figure. */
  text: string;
  source: Source;
  /** Shown in the Key takeaways block at the top. */
  key?: boolean;
  /** Short caveat rendered after the source. */
  note?: string;
};

export type Section = {
  id: string;
  /** Question-style heading matching how people search. */
  question: string;
  /** Direct one- or two-sentence answer, used as the FAQ answer too. */
  answer: string;
  /** Optional second paragraph of context. */
  context?: string;
  stats: Stat[];
};

/** Date every source URL was last opened and the figure confirmed. */
export const LAST_VERIFIED = "2026-09-15";

/* ------------------------------------------------------------------ */
/* Sources. One constant per URL so the reference list stays clean.    */
/* ------------------------------------------------------------------ */

const ISOF_OM_SVENSKA: Source = {
  publisher: "Institutet för språk och folkminnen (Isof)",
  title: "Om svenska språket",
  url: "https://www.isof.se/svenska-spraket/lar-dig-mer-om-svenska-spraket/om-svenska-spraket",
  date: "updated 7 May 2025",
};

const ISOF_SPRAKEN: Source = {
  publisher: "Institutet för språk och folkminnen (Isof)",
  title: "Språken i Sverige",
  url: "https://www.isof.se/flersprakighet/lar-dig-mer-om-flersprakighet/spraken-i-sverige",
  date: "updated 10 June 2026",
};

const SCB_BEFOLKNING: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Sveriges befolkning",
  url: "https://www.scb.se/hitta-statistik/sverige-i-siffror/manniskorna-i-sverige/sveriges-befolkning/",
  date: "data for 31 Dec 2025",
};

const SCB_H1_2026: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Befolkningsstatistik första halvåret 2026",
  url: "https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsstatistik/pong/statistiknyhet/befolkningsstatistik-forsta-halvaret-2026/",
  date: "21 Aug 2026",
};

const SCB_AR_2025: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Befolkningsstatistik år 2025",
  url: "https://www.scb.se/hitta-statistik/statistik-efter-amne/befolkning-och-levnadsforhallanden/befolkningens-sammansattning-och-utveckling/befolkningsstatistik/pong/statistiknyhet/befolkningsstatistik-ar-2025-omgang-1/",
  date: "24 Feb 2026",
};

const SCB_UTRIKES_FODDA: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Utrikes födda i Sverige",
  url: "https://www.scb.se/hitta-statistik/sverige-i-siffror/manniskorna-i-sverige/utrikes-fodda-i-sverige/",
  date: "data for 2025, updated 24 Feb 2026",
};

const SCB_FODELSELAND: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Statistikdatabasen: Folkmängden efter födelseland, år 2025",
  url: "https://www.statistikdatabasen.scb.se/pxweb/sv/ssd/START__BE__BE0101__BE0101E/FodelselandArKCKM/",
  date: "data for 31 Dec 2025",
};

const SCB_AKU_2025: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Arbetskraftsundersökningarna (AKU) 2025",
  url: "https://www.scb.se/hitta-statistik/statistik-efter-amne/arbetsmarknad/utbud-av-arbetskraft/arbetskraftsundersokningarna-aku/pong/statistiknyhet/arbetskraftsundersokningarna-aku-2025/",
  date: "24 Feb 2026",
};

const SCB_BAS_JUNE_2026: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Befolkningens arbetsmarknadsstatus, juni 2026",
  url: "https://www.scb.se/hitta-statistik/statistik-efter-amne/arbetsmarknad/utbud-av-arbetskraft/befolkningens-arbetsmarknadsstatus/pong/statistiknyhet/befolkningens-arbetsmarknadsstatus-juni-2026",
  date: "28 Aug 2026",
};

const SCB_INTEGRATION_VISTELSETID: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Statistikdatabasen: Integration – andel sysselsatta efter vistelsetid",
  url: "https://www.statistikdatabasen.scb.se/pxweb/sv/ssd/START__AA__AA0003__AA0003B/IntGr1RikUtbBAS/",
  date: "data for 2024",
};

const SCB_KOMMUNMOTTAGNA: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Statistikdatabasen: Kommunmottagna flyktingar, andel sysselsatta efter år efter mottagning",
  url: "https://www.statistikdatabasen.scb.se/pxweb/sv/ssd/START__AA__AA0003__AA0003B/KomMotForvAndBAS/",
  date: "2013 cohort followed to 2023",
};

const SCB_PIAAC: Source = {
  publisher: "Statistics Sweden (SCB)",
  title: "Färdigheter och arbete bland utrikes födda (PIAAC 2023)",
  url: "https://www.scb.se/contentassets/23b74e629585468b8b31fd9cf5f8f8d7/uf0546_2022a01_br_a40br2601.pdf",
  date: "2026",
};

const STATFIN: Source = {
  publisher: "Statistics Finland",
  title: "StatFin table 11ra, Key figures on population by region",
  url: "https://pxdata.stat.fi/PxWeb/pxweb/en/StatFin/StatFin__vaerak/11ra.px/",
  date: "data for 31 Dec 2025",
};

const ASUB_2024: Source = {
  publisher: "Ålands statistik- och utredningsbyrå (ÅSUB)",
  title: "Befolkningen 2024",
  url: "https://www.asub.ax/sites/default/files/media/document/Befolkningen%202024.pdf",
  date: "9 Oct 2025",
};

const SPRAKLAG: Source = {
  publisher: "Sveriges riksdag",
  title: "Språklag (2009:600)",
  url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/spraklag-2009600_sfs-2009-600/",
  date: "28 May 2009",
};

const EU_LANGUAGES: Source = {
  publisher: "European Union",
  title: "Languages of the EU",
  url: "https://european-union.europa.eu/principles-countries-history/languages_en",
  date: "current page",
};

const NORDEN_2021: Source = {
  publisher: "Nordic Council of Ministers",
  title: "Does the Nordic language community exist? (Nord 2021:004)",
  url: "https://pub.norden.org/nord2021-004/nord2021-004.pdf",
  date: "2021",
};

const SI_SWEDISH_ABROAD: Source = {
  publisher: "Swedish Institute (Svenska institutet)",
  title: "Swedish around the world",
  url: "https://si.se/en/how-we-work/swedish-around-the-world/",
  date: "updated 17 Aug 2026",
};

const SI_UNDERVISNING: Source = {
  publisher: "Swedish Institute (Svenska institutet)",
  title: "Så stödjer vi undervisningen i svenska",
  url: "https://si.se/sa-arbetar-vi/svenskan-i-varlden/sa-stodjer-vi-undervisningen-i-svenska/",
  date: "updated 13 Dec 2024",
};

const DUOLINGO_2025: Source = {
  publisher: "Duolingo",
  title: "2025 Duolingo Language Report",
  url: "https://blog.duolingo.com/2025-duolingo-language-report/",
  date: "Dec 2025",
};

const DUOLINGO_2024: Source = {
  publisher: "Duolingo",
  title: "2024 Duolingo Language Report",
  url: "https://blog.duolingo.com/2024-duolingo-language-report/",
  date: "Dec 2024",
};

const DUOLINGO_2023: Source = {
  publisher: "Duolingo",
  title: "2023 Duolingo Language Report",
  url: "https://blog.duolingo.com/2023-duolingo-language-report/",
  date: "Dec 2023",
};

const DUOLINGO_2016: Source = {
  publisher: "Duolingo",
  title: "Which countries study which languages",
  url: "https://blog.duolingo.com/which-countries-study-which-languages-and-what-can-we-learn-from-it/",
  date: "5 May 2016",
};

const DUOLINGO_Q2_2026: Source = {
  publisher: "Duolingo, Inc.",
  title: "Q2 2026 Shareholder Letter (SEC filing)",
  url: "https://www.sec.gov/Archives/edgar/data/1562088/000162828026053299/q2fy26duolingo6-30x26share.htm",
  date: "5 Aug 2026",
};

const DUOLINGO_TIME: Source = {
  publisher: "Duolingo",
  title: "Understanding Duolingo's Time Spent Learning Well metric",
  url: "https://blog.duolingo.com/time-spent-learning-well/",
  date: "13 June 2024",
};

const DUOLINGO_STREAK: Source = {
  publisher: "Duolingo",
  title: "Improving the streak",
  url: "https://blog.duolingo.com/improving-the-streak/",
  date: "19 Nov 2020",
};

const FSI: Source = {
  publisher: "U.S. Department of State, Foreign Service Institute",
  title: "Foreign Language Training",
  url: "https://www.state.gov/national-foreign-affairs-training-center/foreign-language-training",
  date: "current page",
};

const CEFR: Source = {
  publisher: "Council of Europe",
  title: "CEFR level descriptions",
  url: "https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions",
  date: "current page",
};

const SKOLVERKET_RATT_TILL_SFI: Source = {
  publisher: "Skolverket",
  title: "Rätt till sfi",
  url: "https://www.skolverket.se/styrning-och-ansvar/regler-och-ansvar/ansvar-i-skolfragor/ratt-till-sfi",
  date: "current page",
};

const SFI_FORORDNING_1994: Source = {
  publisher: "Sveriges riksdag",
  title: "Förordning (1994:895) om svenskundervisning för invandrare (repealed 2011)",
  url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-1994895-om-svenskundervisning-for_sfs-1994-895/",
  date: "9 June 1994",
};

const SKOLVERKET_KOMVUX_2024_NEWS: Source = {
  publisher: "Skolverket",
  title: "Elever och studieresultat i kommunal vuxenutbildning 2024 (statistiknyhet)",
  url: "https://www.skolverket.se/statistik-och-utvarderingar/statistik-om-forskola-och-skola/fler-statistiknyheter/statistik/2025-06-11-elever-och-studieresultat-i-kommunal-vuxenutbildning-2024",
  date: "11 June 2025",
};

const SKOLVERKET_KOMVUX_2024_PM: Source = {
  publisher: "Skolverket",
  title: "Elever och studieresultat i kommunal vuxenutbildning 2024 (PM)",
  url: "https://www.skolverket.se/download/18.1e82e1c81975d4d620511f0/1749635260045/pdf13277.pdf",
  date: "11 June 2025",
};

const SKOLVERKET_RAPPORT_2024_3: Source = {
  publisher: "Skolverket",
  title: "Rapport 2024:3, Studieavbrott och genomströmning i sfi",
  url: "https://www.skolverket.se/download/18.4bc7e15518e78eebd21d2/1711460903591/pdf12641.pdf",
  date: "2024",
};

const SKOLINSPEKTIONEN_SFI: Source = {
  publisher: "Skolinspektionen",
  title: "Rapport 2024:1, Granskning av sfi",
  url: "https://www.skolinspektionen.se/globalassets/02-beslut-rapporter-stat/granskningsrapporter/regeringsrapporter/redovisning-av-regeringsuppdrag/2024/sfi/granskning-av-sfi.pdf",
  date: "28 Feb 2024",
};

const SKOLVERKET_ETABLERING: Source = {
  publisher: "Skolverket",
  title: "Etablering efter kommunal vuxenutbildning",
  url: "https://www.skolverket.se/statistik-och-utvarderingar/statistik-om-forskola-och-skola/fler-statistiknyheter/statistik/2025-10-30-etablering-efter-kommunal-vuxenutbildning-for-elever-som-avslutade-studier-2022",
  date: "30 Oct 2025",
};

const SKOLVERKET_GRUNDSKOLA_2025_26: Source = {
  publisher: "Skolverket",
  title: "Elever och skolenheter i grundskolan läsåret 2025/26",
  url: "https://www.skolverket.se/download/18.5f56aa0719d2185a9521012/1774422766089/pdf13391.pdf",
  date: "25 Mar 2026",
};

const SKOLVERKET_SLUTBETYG_2025: Source = {
  publisher: "Skolverket",
  title: "Slutbetyg i grundskolan våren 2025",
  url: "https://www.skolverket.se/download/18.241f11d019d722f42b719c33/1776153333787/pdf13315.pdf",
  date: "25 Sep 2025",
};

const SKOLVERKET_NP_2025: Source = {
  publisher: "Skolverket",
  title: "Nationella prov i årskurs 6 och 9 våren 2025",
  url: "https://www.skolverket.se/statistik-och-utvarderingar/statistik-om-forskola-och-skola/fler-statistiknyheter/statistik/2025-11-26-statistik-om-nationella-prov-i-arskurs-6-och-9-varen-2025",
  date: "26 Nov 2025",
};

const IFAU_2010: Source = {
  publisher: "IFAU",
  title: "Rapport 2010:10, Sfi och arbetsmarknaden",
  url: "https://www.ifau.se/globalassets/pdf/se/2010/r10-10-sfi-och-arbetsmarknaden.pdf",
  date: "4 June 2010",
};

const MIGRATIONSVERKET_2025: Source = {
  publisher: "Migrationsverket",
  title: "Färre beviljade uppehållstillstånd 2025",
  url: "https://www.migrationsverket.se/nyhetsarkiv/nyhetsarkiv/2026-01-09-farre-beviljade-uppehallstillstand-2025.html",
  date: "9 Jan 2026",
};

const MIGRATIONSVERKET_ARBETE: Source = {
  publisher: "Migrationsverket",
  title: "Statistik: Arbete",
  url: "https://www.migrationsverket.se/Om-Migrationsverket/Statistik/Arbete.html",
  date: "data for 2025",
};

const MIGRATIONSVERKET_ASYL: Source = {
  publisher: "Migrationsverket",
  title: "Statistik: Asyl (Inkomna ansökningar om asyl 2025)",
  url: "https://www.migrationsverket.se/om-migrationsverket/statistik/asyl.html",
  date: "data for 2025",
};

const PROP_MEDBORGARSKAP: Source = {
  publisher: "Government Offices of Sweden (Regeringen)",
  title: "Prop. 2025/26:175, Skärpta krav för svenskt medborgarskap",
  url: "https://www.regeringen.se/rattsliga-dokument/proposition/2026/03/prop.-202526175",
  date: "13 Mar 2026",
};

const PROP_MEDBORGARSKAP_RIKSDAGEN: Source = {
  publisher: "Sveriges riksdag",
  title: "Prop. 2025/26:175, Skärpta krav för svenskt medborgarskap",
  url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/skarpta-krav-for-svenskt-medborgarskap_hd03175/html/",
  date: "Riksdag decision 29 Apr 2026",
};

const SFU30: Source = {
  publisher: "Sveriges riksdag",
  title: "Betänkande 2025/26:SfU30, Utmönstring av permanent uppehållstillstånd",
  url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/utmonstring-av-permanent-uppehallstillstand-och_hd01sfu30/html/",
  date: "4 June 2026",
};

const EF_EPI_SWEDEN: Source = {
  publisher: "EF Education First",
  title: "EF English Proficiency Index 2025, Sweden",
  url: "https://www.ef.com/wwen/epi/regions/europe/sweden/",
  date: "19 Nov 2025",
};

const EF_EPI: Source = {
  publisher: "EF Education First",
  title: "EF English Proficiency Index 2025",
  url: "https://www.ef.com/wwen/epi/",
  date: "19 Nov 2025",
};

const EUROBAROMETER_540_SE: Source = {
  publisher: "European Commission",
  title: "Special Eurobarometer 540, Europeans and their languages, Sweden factsheet",
  url: "https://europa.eu/eurobarometer/api/deliverable/download/file?deliverableId=92139",
  date: "May 2024, fieldwork Sep–Oct 2023",
};

const EUROBAROMETER_540_ANNEX: Source = {
  publisher: "European Commission",
  title: "Special Eurobarometer 540, Europeans and their languages, annex tables",
  url: "https://europa.eu/eurobarometer/api/deliverable/download/file?deliverableId=92141",
  date: "May 2024, fieldwork Sep–Oct 2023",
};

const EUROBAROMETER_386: Source = {
  publisher: "European Commission",
  title: "Special Eurobarometer 386, Europeans and their Languages",
  url: "https://ec.europa.eu/assets/eac/languages/policy/strategic-framework/documents/ebs_386_en.pdf",
  date: "June 2012",
};

const EUROSTAT_LANGUAGE_SKILLS: Source = {
  publisher: "Eurostat",
  title: "Foreign language skills statistics (Adult Education Survey 2022)",
  url: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Foreign_language_skills_statistics",
  date: "data for 2022",
};

const SVENSKT_NARINGSLIV: Source = {
  publisher: "Svenskt Näringsliv",
  title: "Rekryteringsenkäten 2025/2026",
  url: "https://www.svensktnaringsliv.se/sakomraden/foretagsjuridik/912q8e_rekryteringsenkat-2025_2026-webbpdf_1249216.html/Rekryteringsenkat+2025_2026+Webb.pdf",
  date: "Mar 2026",
};

const OECD_SWEDEN_2025: Source = {
  publisher: "OECD",
  title: "OECD Economic Surveys: Sweden 2025",
  url: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/oecd-economic-surveys-sweden-2025_70cad22e/75e94b2f-en.pdf",
  date: "June 2025",
};

const SOI_2025_SOCIALA: Source = {
  publisher: "Internetstiftelsen",
  title: "Svenskarna och internet 2025, Sociala medier",
  url: "https://svenskarnaochinternet.se/rapporter/svenskarna-och-internet-2025/sociala-medier/",
  date: "29 Sep 2025",
};

const SOI_2025_TIKTOK: Source = {
  publisher: "Internetstiftelsen",
  title: "Tiktok i Sverige (Svenskarna och internet 2025)",
  url: "https://svenskarnaochinternet.se/utvalt/sociala-medier/tiktok-i-sverige/",
  date: "29 Sep 2025",
};

const BARNEN_2025: Source = {
  publisher: "Internetstiftelsen",
  title: "Barnen och internet 2025, Skärmtid",
  url: "https://svenskarnaochinternet.se/rapporter/barnen-och-internet-2025/skarmtid/",
  date: "2025",
};

const NORDICOM_2025: Source = {
  publisher: "Nordicom, University of Gothenburg",
  title: "Mediebarometern 2025",
  url: "https://www.nordicom.gu.se/en/latest/news/youtube-car-radio-and-fiction-books-how-swedes-consumed-media-2025",
  date: "5 May 2026",
};

const FOHM_REKOMMENDATIONER: Source = {
  publisher: "Folkhälsomyndigheten",
  title: "Rekommendationer för barns och ungas digitala medieanvändning",
  url: "https://www.folkhalsomyndigheten.se/contentassets/201463a976054dde8ad7aa8a47861c0a/rekommendationer-digitala-medier-barns-ungas-medieanvandning.pdf",
  date: "2 Sep 2024",
};

const UNGAR_MEDIER_2025: Source = {
  publisher: "Mediemyndigheten",
  title: "Ungar & medier 2025",
  url: "https://mediemyndigheten.se/globalassets/rapporter-och-analyser/ungar--medier/mediemyndigheten-rapport-ungar-och-medier.pdf",
  date: "2025, survey data 2024",
};

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

export const SECTIONS: Section[] = [
  {
    id: "speakers",
    question: "How many people speak Swedish?",
    answer:
      "Swedish has an estimated 10 million speakers, almost all of them in Sweden, plus about 285,000 registered Swedish speakers in Finland. That places it among the world's 100 largest languages.",
    context:
      "Sweden collects no official statistics on which languages its residents speak, so the speaker count is an estimate from the Institute for Language and Folklore. Finland and Åland, by contrast, register every resident's mother tongue.",
    stats: [
      {
        id: "swedish-speakers",
        figure: "10 million",
        text: "people speak Swedish, and it ranks among the 100 largest languages in the world by number of speakers.",
        source: ISOF_OM_SVENSKA,
        key: true,
      },
      {
        id: "sweden-population-2025",
        figure: "10,605,529",
        text: "people were registered as living in Sweden at the end of 2025.",
        source: SCB_BEFOLKNING,
      },
      {
        id: "sweden-population-mid-2026",
        figure: "10,610,500",
        text: "people were registered in Sweden at the end of June 2026, after growth of about 5,000 in the first half of the year, the lowest this century.",
        source: SCB_H1_2026,
      },
      {
        id: "finland-swedish-speakers",
        figure: "284,611",
        text: "people in Finland were registered with Swedish as their mother tongue at the end of 2025, 5.0% of the population of 5,652,881.",
        source: STATFIN,
        key: true,
        note: "Isof rounds the Finland figure to just under 300,000.",
      },
      {
        id: "aland-swedish-speakers",
        figure: "26,117",
        text: "residents of Åland had Swedish as their mother tongue at the end of 2024, just over 85% of the islands' population.",
        source: ASUB_2024,
      },
      {
        id: "languages-in-sweden",
        figure: "About 200",
        text: "different languages are spoken, written or signed in Sweden.",
        source: ISOF_SPRAKEN,
      },
      {
        id: "language-act",
        figure: "2009",
        text: "is when Sweden's Language Act (Språklag 2009:600) made Swedish the principal language of Sweden and its official language in international contexts.",
        source: SPRAKLAG,
      },
      {
        id: "minority-languages",
        figure: "5",
        text: "national minority languages are recognised alongside Swedish under the Language Act: Finnish, Yiddish, Meänkieli, Romani Chib and Sami.",
        source: SPRAKLAG,
      },
      {
        id: "eu-official-language",
        figure: "24",
        text: "official languages exist in the EU, and Swedish has been one of them since Sweden joined in 1995.",
        source: EU_LANGUAGES,
      },
      {
        id: "nordic-intelligibility",
        figure: "80% vs 23%",
        text: "of young Swedes (aged 16–25) find Norwegian easy to understand, compared with only 23% for Danish, in the Nordic Council of Ministers' survey of over 2,000 young Nordic residents.",
        source: NORDEN_2021,
      },
    ],
  },
  {
    id: "learners",
    question: "How many people are learning Swedish?",
    answer:
      "Around 115,000 adults studied Swedish for Immigrants (SFI) in Sweden in 2024, more than 27,000 students a year study Swedish at 197 universities abroad, and an estimated 25,000 more take evening courses outside Sweden. On Duolingo, Swedish is not in the global top ten, and since 2023 it is not even the most-studied language in Sweden.",
    stats: [
      {
        id: "sfi-students-2024-learners",
        figure: "115,000",
        text: "people studied SFI (Swedish for Immigrants) in Sweden in 2024, 7% fewer than in 2023; the number has fallen every year since 2018.",
        source: SKOLVERKET_KOMVUX_2024_NEWS,
        key: true,
      },
      {
        id: "swedish-at-universities-abroad",
        figure: "27,000+",
        text: "students a year study Swedish at 197 higher-education institutions in 35 countries outside Sweden, according to the Swedish Institute.",
        source: SI_SWEDISH_ABROAD,
        key: true,
        note: "The Institute's Swedish-language page gives a wider figure of just over 200 universities and over 30,000 students, which includes Sweden-studies courses.",
      },
      {
        id: "swedish-evening-courses-abroad",
        figure: "25,000",
        text: "people are estimated to study Swedish in evening courses and study circles outside Sweden, mainly in Germany.",
        source: ISOF_OM_SVENSKA,
      },
      {
        id: "si-lecturers",
        figure: "16",
        text: "Swedish lecturers abroad are funded by the Swedish Institute to support Swedish teaching at foreign universities.",
        source: SI_UNDERVISNING,
      },
      {
        id: "duolingo-top-ten",
        figure: "Not in the top 10",
        text: "is where Swedish sits on Duolingo worldwide: the 2025 top ten is English, Spanish, French, Japanese, German, Korean, Italian, Chinese, Portuguese and Hindi.",
        source: DUOLINGO_2025,
      },
      {
        id: "duolingo-sweden-2023",
        figure: "#2",
        text: "is Swedish's rank among languages studied on Duolingo in Sweden since 2023, when Spanish overtook it for the first time since Duolingo began collecting data.",
        source: DUOLINGO_2023,
      },
      {
        id: "duolingo-second-place-2024",
        figure: "1 country",
        text: "had Swedish as its second-most-studied language on Duolingo in the 2024 report.",
        source: DUOLINGO_2024,
      },
      {
        id: "duolingo-sweden-2016",
        figure: "27%",
        text: "of all Duolingo users in Sweden were learning Swedish in 2016, which Duolingo attributed to immigration.",
        source: DUOLINGO_2016,
        note: "Older data point, kept for the trend.",
      },
      {
        id: "duolingo-scale",
        figure: "58.7 million",
        text: "daily active users used Duolingo in the second quarter of 2026, with 12.7 million paid subscribers and quarterly revenue of $298.5 million.",
        source: DUOLINGO_Q2_2026,
      },
    ],
  },
  {
    id: "time-to-learn",
    question: "How long does it take to learn Swedish?",
    answer:
      "The US Foreign Service Institute puts Swedish in its easiest category for English speakers: about 24 weeks of full-time study, or 552 to 690 class hours, to reach professional working proficiency. In Sweden's SFI system, a completed course takes 36 weeks on average, and students who start with little prior schooling typically need five years to reach the final course D.",
    stats: [
      {
        id: "fsi-category",
        figure: "24 weeks",
        text: "is the Foreign Service Institute's estimate for an English speaker to reach professional working proficiency in Swedish, a Category I language (24–30 weeks, or 552–690 class hours).",
        source: FSI,
        key: true,
      },
      {
        id: "fsi-week",
        figure: "23 + 17 hours",
        text: "is a typical FSI week: 23 hours in class plus 17 hours of self-study, so 24 weeks corresponds to roughly 960 hours of total effort.",
        source: FSI,
        note: "The 960-hour total is our multiplication, not an FSI figure.",
      },
      {
        id: "cefr-levels",
        figure: "6 levels",
        text: "make up the CEFR scale used for Swedish courses and tests, from A1 to C2, grouped as Basic, Independent and Proficient User.",
        source: CEFR,
      },
      {
        id: "sfi-hours-per-week",
        figure: "15 hours",
        text: "of teaching per week, averaged over four weeks, is the legal minimum an SFI programme must offer.",
        source: SKOLVERKET_RATT_TILL_SFI,
      },
      {
        id: "sfi-course-length",
        figure: "36 weeks",
        text: "was the average length of an SFI course completed in 2024; course B on track 1 (for students with little schooling) took 59 weeks, while course D on track 3 took 24.",
        source: SKOLVERKET_KOMVUX_2024_PM,
      },
      {
        id: "sfi-years-to-d",
        figure: "5 years",
        text: "is how long half of the students who started on SFI track 1 course A needed before completing the final course D; students starting on 3C typically needed 2 years and on 3D 1 year.",
        source: SKOLVERKET_RAPPORT_2024_3,
      },
      {
        id: "sfi-525-hours",
        figure: "525 hours",
        text: "was Sweden's statutory guideline for the full SFI programme under the 1994 ordinance, repealed in 2011; no hour guideline exists in the current rules.",
        source: SFI_FORORDNING_1994,
        note: "Historical figure.",
      },
    ],
  },
  {
    id: "sfi",
    question: "How well does SFI (Swedish for Immigrants) work?",
    answer:
      "Of SFI course participants who finished or dropped a course in 2024, 52% passed and 44% dropped out. Among students who started in 2018, 37% had not passed a single course five years later, and only 26% of men had reached the final course D.",
    context:
      "SFI is free, municipally run Swedish tuition for adult immigrants, organised in three tracks (studieväg 1–3) and four courses (A–D). Skolverket publishes the annual statistics; the cohort figures come from its 2024 report on dropout and throughput.",
    stats: [
      {
        id: "sfi-decline-2018-2022",
        figure: "−22.4%",
        text: "is how much SFI enrolment fell between 2018 and 2022, to 123,500 students, of whom 62% were women.",
        source: SKOLVERKET_RAPPORT_2024_3,
      },
      {
        id: "sfi-women-share",
        figure: "64%",
        text: "of SFI students in 2024 were women, up from a low of 51% in 2016 and 2017.",
        source: SKOLVERKET_KOMVUX_2024_PM,
      },
      {
        id: "sfi-age",
        figure: "38 years",
        text: "was the average age of an SFI student in 2024; only 9% were under 25, 53% were 25–39 and 38% were over 39.",
        source: SKOLVERKET_KOMVUX_2024_PM,
      },
      {
        id: "sfi-countries-of-birth",
        figure: "11,400",
        text: "SFI students in 2024 were born in Syria, the most common country of birth, followed by Afghanistan (6,550) and India (6,210).",
        source: SKOLVERKET_KOMVUX_2024_PM,
      },
      {
        id: "sfi-education-background",
        figure: "23% vs 40%",
        text: "of SFI students in 2024 had at most pre-upper-secondary schooling, while 40% had post-secondary education and 46% had at least three years of upper secondary.",
        source: SKOLVERKET_KOMVUX_2024_PM,
      },
      {
        id: "sfi-pass-dropout",
        figure: "52% / 44%",
        text: "of SFI course participants who finished or left a course in 2024 passed it (52%) or dropped out (44%); 4% finished without a pass. Dropout peaked at 54% on courses 1C and 3C.",
        source: SKOLVERKET_KOMVUX_2024_NEWS,
        key: true,
      },
      {
        id: "sfi-cohort-no-pass",
        figure: "37%",
        text: "of students who started SFI in 2018 had not passed a single course by 2022; 41% of women but only 26% of men had passed the final course D within five years.",
        source: SKOLVERKET_RAPPORT_2024_3,
        key: true,
      },
      {
        id: "sfi-schooling-gap",
        figure: "16% vs 43%",
        text: "of SFI students with at most three years of prior schooling completed course D within five years, against 43% of those with 13 or more years of schooling.",
        source: SKOLVERKET_RAPPORT_2024_3,
      },
      {
        id: "sfi-national-tests",
        figure: "90% / 87%",
        text: "of participants passed the national SFI test for course B (90%) and for courses C and D (87%) in 2024.",
        source: SKOLVERKET_KOMVUX_2024_PM,
      },
      {
        id: "sfi-teacher-qualification",
        figure: "53.2%",
        text: "of working SFI teachers held a teaching licence with qualification to teach SFI in 2022/23, although 82.1% had a teaching degree.",
        source: SKOLINSPEKTIONEN_SFI,
      },
      {
        id: "sfi-private-providers",
        figure: "33%",
        text: "of SFI course participants in 2024 studied with a contracted private provider rather than the municipality itself, compared with 48% across all adult education (komvux).",
        source: SKOLVERKET_KOMVUX_2024_PM,
      },
      {
        id: "sfi-after-d",
        figure: "51%",
        text: "of students who left SFI in 2021 with a pass in course D continued in other studies the following year, and 2% went on to higher education.",
        source: SKOLVERKET_ETABLERING,
      },
      {
        id: "sfi-employment-effect",
        figure: "+5 percentage points",
        text: "higher employment after ten years in Sweden was found among SFI participants compared with similar non-participants, in IFAU's study of 155,000 immigrants who arrived 1994–2003; the effect was larger for women and the low-educated.",
        source: IFAU_2010,
      },
    ],
  },
  {
    id: "schools",
    question: "How many pupils study Swedish as a second language?",
    answer:
      "Just over 158,000 pupils in Swedish compulsory school, more than 14% of all pupils, follow the Swedish-as-a-second-language syllabus in 2025/26. Their pass rate in year 9 is 74%, the lowest of any subject, against 94% for pupils following the Swedish syllabus.",
    stats: [
      {
        id: "sva-pupils",
        figure: "158,000",
        text: "pupils in Swedish compulsory school study Swedish as a second language in 2025/26, more than 14% of all pupils, after nine consecutive years of growth; 53% are boys.",
        source: SKOLVERKET_GRUNDSKOLA_2025_26,
      },
      {
        id: "sva-final-grades",
        figure: "74.1% vs 93.6%",
        text: "of year 9 pupils passed Swedish as a second language in spring 2025 (74.1%), compared with 93.6% in Swedish, the lowest pass rate of any compulsory-school subject.",
        source: SKOLVERKET_SLUTBETYG_2025,
      },
      {
        id: "sva-national-tests",
        figure: "74% vs 94%",
        text: "of year 9 pupils following the second-language syllabus got a passing grade on the spring 2025 national test in Swedish (74%), against 94% of pupils following the Swedish syllabus; in year 6 the figures were 74% and 93%.",
        source: SKOLVERKET_NP_2025,
      },
    ],
  },
  {
    id: "immigration",
    question: "Who moves to Sweden and needs to learn Swedish?",
    answer:
      "2.2 million people living in Sweden were born abroad, just over 20% of the population. Immigration is falling fast: 89,400 people moved to Sweden in 2025, down 23% in a year, and since 6 June 2026 Swedish citizenship requires proven knowledge of Swedish.",
    stats: [
      {
        id: "foreign-born",
        figure: "2,210,638",
        text: "people living in Sweden in 2025 were born abroad, just over 20% of the population.",
        source: SCB_UTRIKES_FODDA,
        key: true,
      },
      {
        id: "population-growth-2025",
        figure: "+17,800",
        text: "people (0.2%) was Sweden's population growth in 2025, the lowest in 25 years.",
        source: SCB_AR_2025,
      },
      {
        id: "immigration-2025",
        figure: "89,400",
        text: "people immigrated to Sweden in 2025, down 23% from 2024, while 77,500 emigrated, leaving net immigration of about 11,900.",
        source: SCB_AR_2025,
      },
      {
        id: "largest-birth-countries",
        figure: "194,606",
        text: "Sweden residents were born in Syria, the most common foreign country of birth at the end of 2025, followed by Iraq (141,451), Finland (122,462), Poland (98,311) and Iran (87,292).",
        source: SCB_FODELSELAND,
      },
      {
        id: "residence-permits-2025",
        figure: "88,938",
        text: "first-time residence permits were granted in 2025: 25,211 for family ties, 22,958 for work, 16,382 for studies, 12,810 for protection and 10,935 for EU/EEA cases.",
        source: MIGRATIONSVERKET_2025,
      },
      {
        id: "work-permits-2025",
        figure: "About 11,100",
        text: "work permits were granted in 2025 to workers from outside the EU/EEA; IT architects and systems developers (2,181) were the largest occupational group.",
        source: MIGRATIONSVERKET_ARBETE,
      },
      {
        id: "asylum-2025",
        figure: "6,735",
        text: "first-time asylum applications were lodged in Sweden in 2025, down from 9,645 in 2024.",
        source: MIGRATIONSVERKET_ASYL,
      },
      {
        id: "citizenships-2025",
        figure: "38,767",
        text: "people were granted Swedish citizenship in 2025, down from 65,591 in 2024, after the Migration Agency introduced extra security checks.",
        source: MIGRATIONSVERKET_2025,
      },
      {
        id: "citizenship-language-requirement",
        figure: "6 June 2026",
        text: "is when Sweden's new citizenship rules took effect: applicants must show sufficient knowledge of Swedish and of Swedish society, and the standard residence requirement rose from five to eight years.",
        source: PROP_MEDBORGARSKAP,
        key: true,
      },
      {
        id: "citizenship-test-level",
        figure: "B1 / A2",
        text: "were the CEFR levels proposed by the government inquiry for the citizenship language test (B1 reading and listening, A2 speaking and writing); the adopted law describes the requirement as a 'functional level' of reading and listening comprehension.",
        source: PROP_MEDBORGARSKAP_RIKSDAGEN,
        note: "The CEFR levels come from SOU 2021:2; the bill itself does not name a level.",
      },
      {
        id: "permanent-residence-test",
        figure: "Shelved",
        text: "is the status of the proposed A2-level Swedish test for permanent residence: with permanent permits being phased out from 12 July 2026, the government judged the earlier inquiry's requirements no longer fit for purpose.",
        source: SFU30,
      },
    ],
  },
  {
    id: "english",
    question: "How good is English in Sweden?",
    answer:
      "Very good. 90% of Swedes say they can hold a conversation in English, against 47% across the EU, and Sweden ranks 8th of 123 countries in the 2025 EF English Proficiency Index. That is exactly why learners find it hard to practise Swedish: Swedes switch to English readily.",
    stats: [
      {
        id: "eurobarometer-english",
        figure: "90%",
        text: "of Swedes say they speak English well enough to hold a conversation, compared with 47% across the EU27, and up 4 points since 2012.",
        source: EUROBAROMETER_540_SE,
        key: true,
      },
      {
        id: "eurobarometer-any-language",
        figure: "97%",
        text: "of Swedes can hold a conversation in at least one language other than their mother tongue; only 3% speak no other language, against 39% across the EU27.",
        source: EUROBAROMETER_540_ANNEX,
      },
      {
        id: "eurobarometer-2012",
        figure: "86%",
        text: "of Swedes spoke English as a foreign language in the previous Eurobarometer edition in 2012, when 91% spoke at least one foreign language.",
        source: EUROBAROMETER_386,
      },
      {
        id: "ef-epi-rank",
        figure: "#8 of 123",
        text: "is Sweden's rank in the EF English Proficiency Index 2025, with a score of 609 against a global average of 488, in the 'very high proficiency' band.",
        source: EF_EPI_SWEDEN,
        key: true,
      },
      {
        id: "ef-epi-europe",
        figure: "7",
        text: "countries score above Sweden in EF EPI 2025, all of them European: the Netherlands (624), Croatia (617), Austria (616), Germany (615), Norway (613), Portugal (612) and Denmark (611).",
        source: EF_EPI,
      },
      {
        id: "eurostat-proficient",
        figure: "51.0%",
        text: "of Swedish adults aged 25–64 rate their best foreign language as 'proficient', one of only three EU countries above 50%, and 95.8% know at least one foreign language.",
        source: EUROSTAT_LANGUAGE_SKILLS,
      },
    ],
  },
  {
    id: "jobs",
    question: "Does Swedish matter for getting a job in Sweden?",
    answer:
      "Yes. Unemployment among foreign-born residents was 16.4% in 2025 against 6.2% for the Swedish-born, employment rises steeply with years in Sweden, and nearly one in four Swedish companies names lack of Swedish among applicants as a recruitment obstacle. The OECD finds the employment gap largely disappears once literacy in Swedish is accounted for.",
    stats: [
      {
        id: "unemployment-gap",
        figure: "16.4% vs 6.2%",
        text: "was the 2025 unemployment rate among foreign-born (16.4%) and Swedish-born (6.2%) residents aged 15–74.",
        source: SCB_AKU_2025,
        key: true,
      },
      {
        id: "employment-gap",
        figure: "66.3% vs 69.9%",
        text: "was the 2025 employment rate among foreign-born (66.3%) and Swedish-born (69.9%) residents aged 15–74.",
        source: SCB_AKU_2025,
        note: "The 15–74 band includes pensioners; the 20–64 gap below is wider.",
      },
      {
        id: "foreign-born-employed",
        figure: "1,269,000",
        text: "foreign-born people were employed in Sweden in 2025, about 24% of all 5,263,000 employed residents aged 15–74.",
        source: SCB_AKU_2025,
        note: "The share is our division of SCB's two counts.",
      },
      {
        id: "employment-gap-20-64",
        figure: "85.2% vs 68.7%",
        text: "of Swedish-born and foreign-born women aged 20–64 were employed in June 2026; for men the figures were 84.9% and 73.7%.",
        source: SCB_BAS_JUNE_2026,
      },
      {
        id: "employment-by-years",
        figure: "46.8% → 74.9%",
        text: "is how employment among foreign-born residents aged 20–64 rose with time in Sweden in 2024: 46.8% after 0–1 years, 60.5% after 2–3, 67.7% after 4–9 and 74.9% after 10 or more, against 84.2% for the Swedish-born.",
        source: SCB_INTEGRATION_VISTELSETID,
      },
      {
        id: "refugee-cohort-employment",
        figure: "5.6% → 65.8%",
        text: "is the employment path of refugees and their relatives received by municipalities in 2013: 5.6% in the year of arrival, 37.6% after three years, 51.5% after five and 65.8% after ten.",
        source: SCB_KOMMUNMOTTAGNA,
      },
      {
        id: "swedish-skills-employment",
        figure: "About 10 percentage points",
        text: "higher probability of having a job, and a similar rise in annual income, is associated with speaking or writing Swedish 'well' rather than 'poorly', according to research summarised by IFAU.",
        source: IFAU_2010,
        note: "Correlation, not a causal estimate.",
      },
      {
        id: "employers-swedish",
        figure: "23%",
        text: "of Swedish companies cite applicants' lack of Swedish language skills as an obstacle to recruitment; in the bus industry the share is 57%.",
        source: SVENSKT_NARINGSLIV,
        key: true,
        note: "Employer survey of 5,032 companies, not an official statistic.",
      },
      {
        id: "piaac-literacy-gap",
        figure: "−83 points",
        text: "below the native-born is where immigrants to Sweden from outside Europe and North America scored in literacy in PIAAC 2023, more than one and a half proficiency levels; the OECD finds the foreign/native employment gap is largely explained by literacy differences.",
        source: OECD_SWEDEN_2025,
        note: "PIAAC tests literacy in Swedish, so this partly measures Swedish-language skill.",
      },
      {
        id: "piaac-reading-range",
        figure: "205–293 vs 272–324",
        text: "points was the middle-half reading score range of foreign-born adults in Sweden in PIAAC 2023, against 272–324 for the Swedish-born; those resident 11 or more years scored clearly higher than more recent arrivals.",
        source: SCB_PIAAC,
      },
    ],
  },
  {
    id: "screen-time",
    question: "How much time do Swedes spend on their phones?",
    answer:
      "85% of Swedish internet users are on social media every day, and about a third of the population spends an hour or more on it on an average day. Teenagers average six to seven hours of free-time screen use daily, two to three times the Public Health Agency's recommended maximum.",
    context:
      "We include these because they answer the question every Swedish learner eventually asks: where is the time going to come from? Swescroll exists to convert some of this time into vocabulary practice.",
    stats: [
      {
        id: "social-media-daily",
        figure: "85%",
        text: "of Swedish internet users aged 8 and over use social media every day, and 92% at least weekly.",
        source: SOI_2025_SOCIALA,
        key: true,
      },
      {
        id: "platforms-daily",
        figure: "49% / 47% / 31% / 25% / 14%",
        text: "of Swedish internet users use Facebook, Instagram, YouTube, Snapchat and TikTok respectively every day in 2025.",
        source: SOI_2025_SOCIALA,
      },
      {
        id: "tiktok-daily",
        figure: "14%",
        text: "of Swedish internet users aged 8 and over use TikTok daily, and 22% used it in the past year.",
        source: SOI_2025_TIKTOK,
      },
      {
        id: "tiktok-young",
        figure: "53%",
        text: "of Swedes born in the 2000s use TikTok daily: 7 in 10 women in that age group, against 4 in 10 men.",
        source: SOI_2025_TIKTOK,
      },
      {
        id: "snapchat-young",
        figure: "79%",
        text: "of Swedes born in the 2000s use Snapchat every day.",
        source: SOI_2025_SOCIALA,
      },
      {
        id: "social-media-average-day",
        figure: "84%",
        text: "of Swedes aged 9–85 used social media on an average day in 2025; among 15–24-year-olds the figure was 97%.",
        source: NORDICOM_2025,
      },
      {
        id: "social-media-time",
        figure: "34%",
        text: "of Swedes spent an hour or more on social media on an average day in 2025: 17% more than two hours and 17% between one and two hours, while 22% spent 30–60 minutes and 28% up to 30 minutes.",
        source: NORDICOM_2025,
        note: "The 34% is the sum of the two top bands.",
      },
      {
        id: "youtube-vs-tv",
        figure: "52% vs 46%",
        text: "of Swedes aged 9–85 watched YouTube on an average day in 2025, overtaking scheduled TV (46%) for the first time.",
        source: NORDICOM_2025,
      },
      {
        id: "screen-time-recommendations",
        figure: "Max 2–3 hours",
        text: "of daily screen time is the Public Health Agency's recommendation for 13–18-year-olds; the limits are 1–2 hours for ages 6–12, 1 hour for ages 2–5 and none under age 2.",
        source: FOHM_REKOMMENDATIONER,
      },
      {
        id: "teen-screen-time",
        figure: "6 h 10 min",
        text: "per day is the average free-time screen use of Swedish 13–16-year-olds across mobile, tablet and computer; 17–18-year-olds average 7 hours and 9–12-year-olds 3 hours 43 minutes.",
        source: UNGAR_MEDIER_2025,
      },
      {
        id: "teen-too-much",
        figure: "+10 percentage points",
        text: "more 17–18-year-olds (and 5 points more 13–16-year-olds) said they spend too much time on social media in 2024 than in 2022; those who feel they overuse average 2.5–3 hours a day.",
        source: UNGAR_MEDIER_2025,
      },
      {
        id: "parents-argue",
        figure: "37%",
        text: "of Swedish parents argue with their 8–19-year-old about screen time; 92% have heard of the Public Health Agency's recommendations but only one in four say the recommendations changed anything.",
        source: BARNEN_2025,
      },
      {
        id: "duolingo-15-minutes",
        figure: "15 minutes",
        text: "a day is the study time Duolingo optimises its product for, stating that 5 minutes a day is too little to reach goals quickly.",
        source: DUOLINGO_TIME,
      },
      {
        id: "duolingo-streak",
        figure: "2.4×",
        text: "more likely to use the app the next day are Duolingo learners who reach a 7-day streak.",
        source: DUOLINGO_STREAK,
      },
    ],
  },
];

export function allStats(): Stat[] {
  return SECTIONS.flatMap((section) => section.stats);
}

export function keyTakeaways(): Stat[] {
  return allStats().filter((stat) => stat.key);
}

/** Unique sources in order of first use, for the reference list. */
export function sourceList(): Source[] {
  const seen = new Set<string>();
  const sources: Source[] = [];
  for (const stat of allStats()) {
    if (seen.has(stat.source.url)) continue;
    seen.add(stat.source.url);
    sources.push(stat.source);
  }
  return sources;
}

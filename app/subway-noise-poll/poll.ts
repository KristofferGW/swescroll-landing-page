/**
 * The numbers on this page are invented. The page says so, loudly, in its
 * methodology section — it is a joke poll, not a dataset. Keeping the figures
 * in one file is still worth it: the bars, the JSON-LD and the prose all read
 * from here, so the fiction stays internally consistent.
 */

export type Option = {
  id: string;
  /** The answer as it appeared on the imaginary ballot. */
  label: string;
  /** Swedish term, where the answer has one. */
  swedish?: string;
  share: number;
  note: string;
};

export type Split = {
  label: string;
  share: number;
  note?: string;
};

export type Offence = {
  label: string;
  share: number;
  verdict: string;
};

/** The headline question, and the winner. */
export const QUESTION =
  "What noise level should the tunnelbana be kept at?";

export const RESPONDENTS = 2412;

export const OPTIONS: Option[] = [
  {
    id: "knapptyst",
    label: "Completely silent",
    swedish: "knäpptyst",
    share: 61,
    note:
      "No talking, no music, no phone, no crisps. A knäpp is a small click — this is the volume at which a click would be an event.",
  },
  {
    id: "whisper",
    label: "Whispering, but only with people you already knew before boarding",
    share: 18,
    note:
      "Striking up a conversation on the platform does not qualify. The friendship must predate the journey.",
  },
  {
    id: "headphones",
    label: "Headphones allowed, at a volume audible to exactly one person",
    share: 12,
    note:
      "Any leakage disqualifies. Respondents were firm that tss-tss-tss counts as music being played at them.",
  },
  {
    id: "normal",
    label: "Normal conversation, held quietly",
    share: 6,
    note:
      "Supported mainly by respondents who had recently returned from abroad.",
  },
  {
    id: "speaker",
    label: "Phone calls on speaker",
    share: 2,
    note:
      "We have the IP addresses and we have forwarded them to no one, because that is not how polls work, but we were asked to.",
  },
  {
    id: "abstained",
    label: "Declined to answer",
    share: 1,
    note:
      "Answering would have required speaking. We respected this and walked away.",
  },
];

/** Same question, asked in different places. */
export const BY_CITY: Split[] = [
  { label: "Malmö", share: 49, note: "Closest to Denmark. Make of that what you will." },
  { label: "Göteborg", share: 54, note: "Wanted silence, but warmly." },
  { label: "Stockholm", share: 61 },
  { label: "Uppsala", share: 66 },
  { label: "Umeå", share: 78 },
  {
    label: "Kiruna",
    share: 91,
    note: "Three respondents asked whether a quieter option was available.",
  },
];

/** Same question, asked at different hours. */
export const BY_HOUR: Split[] = [
  { label: "06:00–09:00", share: 74, note: "Morning commute. Non-negotiable." },
  { label: "09:00–15:00", share: 52, note: "Pensioners and parental leave. Standards relax." },
  { label: "15:00–18:00", share: 68 },
  { label: "18:00–23:00", share: 59 },
  {
    label: "After 23:00 on a Friday",
    share: 11,
    note: "The one window in which Swedes tolerate noise, and only because they are making it.",
  },
];

/** Share of respondents who classified each sound as noise. */
export const OFFENCES: Offence[] = [
  { label: "A phone call on speaker", share: 97, verdict: "Noise" },
  { label: "A video played without headphones", share: 96, verdict: "Noise" },
  { label: "A group of six who are enjoying themselves", share: 89, verdict: "Noise" },
  { label: "Headphone leakage (tss tss tss)", share: 83, verdict: "Noise" },
  { label: "Opening a bag of crisps", share: 71, verdict: "Noise" },
  { label: "Laughing", share: 58, verdict: "Noise, regrettably" },
  { label: "Speaking to a stranger unprompted", share: 54, verdict: "Noise, and alarming" },
  { label: "A plastic bag being rearranged", share: 44, verdict: "Noise" },
  { label: "Sneezing", share: 31, verdict: "Forgiven" },
  { label: "Asking someone to move their bag off the seat", share: 22, verdict: "Justified noise" },
  { label: 'Saying "ursäkta" to get past', share: 9, verdict: "Not noise. Load-bearing." },
];

/** Not real people. Nobody was interviewed. */
export const VOICES: { quote: string; attribution: string }[] = [
  {
    quote:
      "I do not need it silent. I just need it to be the kind of silent where I can hear the train.",
    attribution: "Respondent 114, Stockholm, who selected knäpptyst",
  },
  {
    quote:
      "If two people are talking I can ignore it. If one person is talking, I am in the call.",
    attribution: "Respondent 702, Göteborg",
  },
  {
    quote:
      "The seat next to me is not free. It is holding my jacket. My jacket has had a long day.",
    attribution: "Respondent 1,188, Solna",
  },
  {
    quote: "I have been on this line for eleven years and it has gone very well.",
    attribution: "Respondent 1,904, who has not spoken to anyone on it",
  },
  {
    quote:
      "Someone laughed near Gamla stan and four of us looked up at the same time. We did not discuss it.",
    attribution: "Respondent 2,331",
  },
];

/** Real words, actually useful. The only non-fiction on the page. */
export const GLOSSARY: { term: string; meaning: string; use: string }[] = [
  {
    term: "knäpptyst",
    meaning: "Dead silent. The winning option.",
    use: "Det var knäpptyst i vagnen. — The carriage was dead silent.",
  },
  {
    term: "tyst",
    meaning: "Quiet, silent.",
    use: "Kan du vara tyst? — Can you be quiet?",
  },
  {
    term: "tystnad",
    meaning: "Silence, the noun. A thing you can have, keep and enjoy.",
    use: "Äntligen tystnad. — Silence at last.",
  },
  {
    term: "lugn och ro",
    meaning: "Peace and quiet. Literally calm and rest.",
    use: "Jag vill bara ha lugn och ro. — I just want some peace and quiet.",
  },
  {
    term: "ursäkta",
    meaning: "Excuse me. The one sound everyone agrees is permitted.",
    use: "Ursäkta, ska du av här? — Excuse me, are you getting off here?",
  },
  {
    term: "Kan du sänka?",
    meaning: "Can you turn it down? Said rarely, and only after long deliberation.",
    use: "Kan du sänka lite, tack? — Could you turn it down a bit, please?",
  },
  {
    term: "Är det ledigt?",
    meaning: "Is this seat free? Technically a question, functionally a confrontation.",
    use: "Ursäkta, är det ledigt? — Excuse me, is this seat taken?",
  },
  {
    term: "hålla tyst",
    meaning: "To keep quiet, to say nothing.",
    use: "Jag höll tyst hela resan. — I kept quiet the whole journey.",
  },
];

export const WINNER = OPTIONS[0];

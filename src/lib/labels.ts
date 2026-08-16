export const VERDICT_LABELS = {
  teachable: 'Teachable',
  teachable_with_guardrails: 'Teachable with guardrails',
  do_not_teach: 'Do not teach',
} as const;

export type Verdict = keyof typeof VERDICT_LABELS;

export function verdictLabel(verdict: Verdict): string {
  return VERDICT_LABELS[verdict];
}

export function reliabilityLine(runsSuccess: number, runsTotal: number): string {
  return runsSuccess + ' of ' + runsTotal + ' unattended runs';
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatNetMinutes(n: number): string {
  const sign = n > 0 ? '+' : '';
  return sign + n + ' min/week';
}

export function hasApiLabel(hasApi: boolean): string {
  return hasApi ? 'Has API' : 'No API';
}

export const SITE = {
  title: 'Teach a Task',
  description: 'A library of tested agent tasks.',
  url: 'https://teachatask.com',
} as const;

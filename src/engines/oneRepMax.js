const round = n => Math.round(n);
export function estimateOneRepMax(weightKg, reps, rpe = null) {
  const w = Math.round(Number(weightKg) * 10000);
  const actual = Math.max(1, Math.min(12, Math.trunc(Number(reps))));
  const rir = rpe == null ? 0 : Math.max(0, 10 - Number(rpe));
  const effective = actual + rir;
  const epley = w * (1 + effective / 30);
  const brzycki = effective < 37 ? w * 36 / (37 - effective) : epley;
  const wathan = 100 * w / (48.8 + 53.8 * Math.exp(-0.075 * effective));
  const lombardi = w * Math.pow(effective, 0.10);
  const consensus = round(.35*epley + .35*brzycki + .15*wathan + .15*lombardi);
  return {epley:round(epley)/10000,brzycki:round(brzycki)/10000,wathan:round(wathan)/10000,lombardi:round(lombardi)/10000,consensus:consensus/10000,effectiveReps:effective};
}

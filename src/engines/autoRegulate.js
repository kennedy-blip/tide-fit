export function recommendNextLoad({weightKg,targetRpe,actualRpe,incrementKg=2.5}) {
 const delta=Number(actualRpe)-Number(targetRpe); const factor=Math.max(.875,Math.min(1.05,1-delta*.025));
 const raw=Number(weightKg)*factor; const next=Math.round(raw/incrementKg)*incrementKg;
 return {weightKg:next,changeKg:Number((next-weightKg).toFixed(2)),deltaRpe:Number(delta.toFixed(1)),factor:Number(factor.toFixed(4)),reason:delta>0? 'Effort exceeded target; consider reducing the next load.':delta<0?'Effort was below target; a small increase may be appropriate.':'Effort matched target.'};
}

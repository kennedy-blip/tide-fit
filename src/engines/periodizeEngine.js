export function generateMesocycle({muscle='Chest',mev=10,mav=16,mrv=22,weeks=5}={}) {
 const schedule=[{name:'Accumulation',sets:mev,rir:3.5,intensity:70},{name:'Progressive overload',sets:Math.round((mev+mav)/2),rir:2.5,intensity:75},{name:'Peak adaptive',sets:mav,rir:1.5,intensity:80},{name:'High workload',sets:Math.min(mrv,Math.max(mav,mrv)),rir:1,intensity:82.5},{name:'Deload',sets:Math.max(1,Math.round(mev*.5)),rir:4,intensity:60}];
 return {muscle,weeks:schedule.slice(0,Math.max(4,Math.min(6,weeks))).map((w,i)=>({...w,week:i+1}))};
}

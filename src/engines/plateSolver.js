export function solvePlates(targetKg, barKg=20, collarPairKg=.5, inventory=[25,20,15,10,5,2.5,1.25,.5]) {
 const dg=n=>Math.round(Number(n)*10000); const target=dg(targetKg), bar=dg(barKg), collars=dg(collarPairKg);
 const numerator=target-bar-collars;
 if(!Number.isInteger(numerator/2)||numerator<0) return {ok:false,reason:'Target cannot be split evenly across both sleeves.',plates:[],loadedKg:bar/10000+collars/10000,remainderKg:target/10000-(bar+collars)/10000};
 const wanted=numerator/2, coins=[...inventory].map(dg).filter(x=>x>0).sort((a,b)=>b-a);
 const dp=new Map([[0,[]]]);
 for(const p of coins){for(let s=wanted;s>=p;s--){const prev=dp.get(s-p);if(prev && (!dp.has(s)||prev.length+1<dp.get(s).length)) dp.set(s,[...prev,p]);}}
 const chosen=dp.get(wanted); if(!chosen) return {ok:false,reason:'Available rack inventory cannot make this exact load.',plates:[],remainderKg:0};
 return {ok:true,plates:chosen.map(x=>x/10000),perSideKg:wanted/10000,loadedKg:target/10000,remainderKg:0};
}

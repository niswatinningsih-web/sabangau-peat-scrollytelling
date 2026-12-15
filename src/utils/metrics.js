import { linearImpute, movingAverageImpute } from './imputation.js'
export function evaluateImputation(rows, key, method, seed = 42) {
  const known = rows.map((r,i)=>r[key] == null ? null : {i,v:r[key]}).filter(Boolean)
  if (known.length < 10) return {rmse:null,mape:null,count:0}
  // PRNG seeded so evaluation can be repeated consistently and explained.
  let state = seed >>> 0
  const random = () => { state = (1664525*state+1013904223)>>>0; return state/4294967296 }
  const hidden = new Set()
  while (hidden.size < Math.max(1, Math.round(known.length*0.1))) hidden.add(known[Math.floor(random()*known.length)].i)
  const masked = rows.map((r,i)=>hidden.has(i)?null:r[key])
  const estimate = method === 'linear' ? linearImpute(masked) : movingAverageImpute(masked,5)
  const errors = [...hidden].map(i=>({actual:rows[i][key],pred:estimate[i]})).filter(x=>x.pred!=null)
  if (!errors.length) return {rmse:null,mape:null,count:0}
  const rmse=Math.sqrt(errors.reduce((s,x)=>s+(x.actual-x.pred)**2,0)/errors.length)
  const valid=errors.filter(x=>x.actual!==0)
  const mape=valid.length?100*valid.reduce((s,x)=>s+Math.abs((x.actual-x.pred)/x.actual),0)/valid.length:null
  return {rmse,mape,count:errors.length}
}

export function linearForecast(rows, key='wt', n=14, horizon=4) {
  const valid=rows.filter(r=>r[key]!=null).slice(-n)
  if(valid.length<2) return []
  const xs=valid.map(r=>r.day), ys=valid.map(r=>r[key])
  const mx=xs.reduce((a,b)=>a+b,0)/xs.length, my=ys.reduce((a,b)=>a+b,0)/ys.length
  const slope=xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0)/xs.reduce((s,x)=>s+(x-mx)**2,0)
  const intercept=my-slope*mx
  const last=Math.max(...rows.map(r=>r.day))
  return Array.from({length:horizon},(_,i)=>({day:last+i+1,wt:intercept+slope*(last+i+1),forecast:true}))
}
export function classifyRisk(wt, sm) {
  if (wt == null) return {level:'Belum dapat dinilai', action:'Lengkapi atau imputasi data sensor terlebih dahulu.'}
  if (wt < -0.9 || (sm != null && sm < 30))
    return {level:'Ekstrem', action:'Siaga penuh, lakukan pembasahan lahan (rewetting) dan batasi akses area rawan.'}
  if (wt < -0.7 || (wt < -0.4 && sm != null && sm < 45))
    return {level:'Tinggi', action:'Siagakan regu pemadam/MPA dan larang pembakaran terbuka.'}
  if (wt < -0.4)
    return {level:'Sedang', action:'Tingkatkan patroli harian dan periksa kesiapan pompa air/embung.'}
  return {level:'Rendah', action:'Lakukan pemantauan sensor rutin dan perawatan sekat kanal.'}
}

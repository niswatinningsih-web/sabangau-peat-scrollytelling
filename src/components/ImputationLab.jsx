import { evaluateImputation } from '../utils/metrics.js'
export default function ImputationLab({rows}) {
  const [seed,setSeed]=React.useState(42)
  const [result,setResult]=React.useState(null)
  function run(){setResult(['wt','sm','rain','temp'].map(key=>({key,linear:evaluateImputation(rows,key,'linear',seed),moving:evaluateImputation(rows,key,'moving',seed)})));setSeed(seed+1)}
  return <section className="panel"><h3>Lab evaluasi imputasi</h3><p>Simulasikan sekitar 10% data valid disembunyikan. Seed membuat percobaan dapat diulang.</p><button onClick={run}>Uji akurasi (seed {seed})</button>
  {result&&<table><thead><tr><th>Variabel</th><th>Metode</th><th>RMSE</th><th>MAPE</th><th>n</th></tr></thead><tbody>{result.flatMap(r=>[['Interpolasi linier',r.linear],['Moving average',r.moving]].map(([m,v])=><tr key={r.key+m}><td>{r.key}</td><td>{m}</td><td>{v.rmse?.toFixed(4)??'—'}</td><td>{v.mape?.toFixed(2)??'—'}%</td><td>{v.count}</td></tr>))}</tbody></table>}
  </section>
}
import React from 'react'

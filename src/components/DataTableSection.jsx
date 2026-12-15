import React,{useMemo,useState} from 'react'
export default function DataTableSection({rows}) {
  const [query,setQuery]=useState(''),[missingOnly,setMissingOnly]=useState(false)
  const filtered=useMemo(()=>rows.filter(r=>(!query||String(r.day).includes(query))&&(!missingOnly||['wt','sm','rain','temp'].some(k=>r[k]==null))),[rows,query,missingOnly])
  return <section className="panel"><h3>Data harian Sabangau</h3><div className="toolbar"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nomor hari…"/><label><input type="checkbox" checked={missingOnly} onChange={e=>setMissingOnly(e.target.checked)}/> Hanya data hilang</label></div>
  <div className="table-scroll"><table><thead><tr><th>Hari</th><th>Water Table (m)</th><th>Soil Moisture (%)</th><th>Rainfall</th><th>Temperature (°C)</th></tr></thead><tbody>{filtered.map(r=><tr key={r.day}><td>{r.day}</td>{['wt','sm','rain','temp'].map(k=><td className={r[k]==null?'missing':''} key={k}>{r[k]==null?'Data hilang':r[k].toFixed(4)}</td>)}</tr>)}</tbody></table></div><small>{filtered.length} dari {rows.length} baris</small></section>
}

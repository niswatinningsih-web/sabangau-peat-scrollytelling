import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)
export default function PeatTimeSeriesChart({rows, variable='wt', focus=null, forecast=[]}) {
  const labels=rows.map(r=>`Hari ${r.day}`)
  const raw=rows.map(r=>r[variable])
  const linear=rows.map(r=>r[`${variable}_linear`])
  const moving=rows.map(r=>r[`${variable}_moving`])
  const datasets=[
    {label:'Data asli',data:raw,borderColor:'#245f4a',backgroundColor:'#245f4a',spanGaps:false,pointRadius:raw.map(v=>v==null?5:2)},
    {label:'Interpolasi linier',data:linear,borderColor:'#e29b37',borderDash:[5,4],pointRadius:0,spanGaps:true},
    {label:'Moving average',data:moving,borderColor:'#6289b6',borderDash:[2,4],pointRadius:0,spanGaps:true}
  ]
  if(variable==='wt' && forecast.length) datasets.push({label:'Proyeksi h=4',data:[...Array(rows.length).fill(null),...forecast.map(x=>x.wt)],borderColor:'#b94b43',borderDash:[8,5],pointRadius:4,spanGaps:true})
  return <div className="chart-wrap"><Line data={{labels:[...labels,...(forecast.length?forecast.map(x=>`Hari ${x.day}`):[])],datasets}} options={{
    responsive:true, maintainAspectRatio:false, interaction:{mode:'index',intersect:false},
    plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:c=>`${c.dataset.label}: ${c.parsed.y==null?'Data hilang':c.parsed.y.toFixed(3)}`}}},
    scales:{y:{title:{display:true,text:variable==='wt'?'Muka air tanah (m)':variable==='sm'?'Kelembapan (%)':variable==='temp'?'Suhu (°C)':'Curah hujan'}}}
  }}/></div>
}

import React,{useEffect,useMemo,useState,useCallback} from 'react'
import HeroSection from './components/HeroSection.jsx'
import ScrollyContainer from './components/ScrollyContainer.jsx'
import PeatTimeSeriesChart from './components/PeatTimeSeriesChart.jsx'
import ImputationLab from './components/ImputationLab.jsx'
import RiskMatrixSection from './components/RiskMatrixSection.jsx'
import DataTableSection from './components/DataTableSection.jsx'
import MethodologySection from './components/MethodologySection.jsx'
import {parseSabangauCsv} from './utils/csvParser.js'
import {linearImpute,movingAverageImpute} from './utils/imputation.js'
import {linearForecast} from './utils/forecastAndRisk.js'
const chapters=[
 {title:'Awal pengamatan: gambut masih lebih basah',text:'Mulailah dari awal deret. Muka air tanah dan kelembapan memberi konteks tentang kondisi gambut; angka sensor perlu dibaca sebagai tren, bukan berdiri sendiri.'},
 {title:'Saat sensor terputus di tengah hutan',text:'Hari 114–116 dan 145 memiliki bagian data kosong dalam dataset rancangan. Grafik membedakan data terukur dan nilai hasil imputasi, agar pemulihan data tidak disalahartikan sebagai pengukuran asli.'},
 {title:'Menguji ketepatan sebelum mengambil keputusan',text:'Imputasi membantu mengisi celah, tetapi hasilnya tetap perkiraan. Uji dengan menyembunyikan sebagian nilai yang diketahui dan bandingkan prediksi terhadap nilai aslinya.'},
 {title:'Puncak kemarau dan zona bahaya',text:'Muka air yang semakin dalam dan kelembapan yang menurun dapat menjadi tanda kondisi lebih kering. Aturan risiko di aplikasi dibuat transparan dan disertai tindakan yang dapat dipahami.'},
 {title:'Membaca empat hari ke depan',text:'Regresi linier pada 14 pengamatan valid terakhir digunakan untuk proyeksi pendek empat langkah. Ini pendekatan sederhana, bukan ramalan operasional.'},
 {title:'Membaca data dan batas metode',text:'Jelajahi tabel lengkap, evaluasi imputasi, aturan risiko, metodologi, rujukan, dan keterbatasan. Aplikasi ini merupakan media edukasi.'}
]
export default function App(){
 const [rows,setRows]=useState([]),[error,setError]=useState(''),[active,setActive]=useState(0),[variable,setVariable]=useState('wt')
 useEffect(()=>{fetch('/data/sabangau_sample.csv').then(r=>{if(!r.ok)throw new Error('File dataset belum tersedia. Tambahkan sabangau_sample.csv resmi dari dosen ke public/data/.');return r.text()}).then(t=>setRows(parseSabangauCsv(t))).catch(e=>setError(e.message))},[])
 const prepared=useMemo(()=>{
   const filled={}
   for(const key of ['wt','sm','rain','temp']){
     const values=rows.map(r=>r[key])
     const linear=linearImpute(values), moving=movingAverageImpute(values,5)
     filled[key]={linear,moving}
   }
   return rows.map((r,i)=>({...r,
     wt_linear:filled.wt.linear[i],wt_moving:filled.wt.moving[i],
     sm_linear:filled.sm.linear[i],sm_moving:filled.sm.moving[i],
     rain_linear:filled.rain.linear[i],rain_moving:filled.rain.moving[i],
     temp_linear:filled.temp.linear[i],temp_moving:filled.temp.moving[i]
   }))
 },[rows])
 const forecast=useMemo(()=>linearForecast(rows),[rows])
 const onActive=useCallback(i=>setActive(i),[])
 const focus=active===1?[110,150]:active===3?[151,192]:null
 return <><HeroSection count={rows.length}/>{error&&<div className="notice"><strong>Dataset belum dimuat</strong><p>{error}</p><p>Jangan gunakan data buatan. Aplikasi akan membaca file CSV resmi saat file tersedia.</p></div>}
 <main id="cerita"><section className="intro"><span className="eyebrow">CERITA DATA</span><h2>Air adalah jejak pertama.</h2><p>Gulir cerita di bawah. Grafik akan menyesuaikan bab yang sedang dibaca.</p></section>
 <div className="scrolly-layout"><ScrollyContainer chapters={chapters} onActive={onActive}/><aside className="chart-sticky"><div className="chart-heading"><span className="chapter">GRAFIK INTERAKTIF</span><h3>{chapters[active]?.title}</h3><select value={variable} onChange={e=>setVariable(e.target.value)}><option value="wt">Muka Air Tanah</option><option value="sm">Kelembapan Tanah</option><option value="rain">Curah Hujan</option><option value="temp">Suhu Permukaan</option></select></div><PeatTimeSeriesChart rows={prepared} variable={variable} focus={focus} forecast={forecast}/><p className="chart-note">Titik data kosong tetap terlihat pada data asli. Garis putus-putus menunjukkan metode imputasi.</p></aside></div>
 <ImputationLab rows={rows}/><RiskMatrixSection latest={rows.at(-1)}/><DataTableSection rows={rows}/><MethodologySection/>
 </main><footer><span>JEJAK AIR DI GAMBUT SABANGAU</span><span>Proyek UAS · Simulasi akademik</span></footer></>
}

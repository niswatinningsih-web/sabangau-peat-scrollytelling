export const VARIABLES = [
  { key: 'wt', label: 'Muka Air Tanah', unit: 'm' },
  { key: 'sm', label: 'Kelembapan Tanah', unit: '%' },
  { key: 'rain', label: 'Curah Hujan', unit: '' },
  { key: 'temp', label: 'Suhu Permukaan', unit: '°C' }
]
export function linearImpute(values) {
  const out = [...values]
  for (let i = 0; i < out.length; i++) {
    if (out[i] != null) continue
    let left = i - 1, right = i + 1
    while (left >= 0 && out[left] == null) left--
    while (right < out.length && out[right] == null) right++
    if (left >= 0 && right < out.length) {
      out[i] = out[left] + (out[right] - out[left]) * (i - left) / (right - left)
    } else if (left >= 0) out[i] = out[left]
    else if (right < out.length) out[i] = out[right]
  }
  return out
}
export function movingAverageImpute(values, k = 5) {
  const out = [...values], radius = Math.floor(k / 2)
  values.forEach((v, i) => {
    if (v != null) return
    const neighbors = []
    for (let j = Math.max(0, i-radius); j <= Math.min(values.length-1, i+radius); j++)
      if (values[j] != null) neighbors.push(values[j])
    if (neighbors.length) out[i] = neighbors.reduce((a,b)=>a+b,0)/neighbors.length
  })
  return linearImpute(out)
}
export function imputeRows(rows, method) {
  return rows.map((r, i) => ({...r, ...Object.fromEntries(VARIABLES.map(v => [v.key, method(rows.map(x=>x[v.key]))[i]]))}))
}

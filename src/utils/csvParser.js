// Parser CSV sederhana untuk format dataset Sabangau: angka desimal memakai koma
// di dalam tanda kutip, misalnya "-0,4335104895".
function parseCsvLine(line) {
  const cells = []
  let cell = '', quoted = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') { cell += '"'; i++ }
      else quoted = !quoted
    } else if (ch === ',' && !quoted) {
      cells.push(cell.trim()); cell = ''
    } else cell += ch
  }
  cells.push(cell.trim())
  return cells
}
function numeric(value) {
  if (!value || value.toLowerCase() === 'na' || value.toLowerCase() === 'nan' || value === '-') return null
  const normalized = value.replace(',', '.')
  const n = Number(normalized)
  return Number.isFinite(n) ? n : null
}
export function parseSabangauCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(x => x.trim())
  if (lines.length < 2) throw new Error('CSV kosong atau hanya memiliki header.')
  const headers = parseCsvLine(lines[0]).map(x => x.toLowerCase().replace(/[^a-z0-9]/g, ''))
  const find = (aliases) => headers.findIndex(h => aliases.some(a => h.includes(a)))
  const dayIndex = find(['day', 'hari'])
  const wtIndex = find(['watertable', 'waterlevel', 'mukaair'])
  const smIndex = find(['soilmoisture', 'soilwater', 'kelembapantanah'])
  const rainIndex = find(['rainfall', 'rain', 'curahhujan'])
  const tempIndex = find(['temperature', 'temp', 'suhu'])
  if ([wtIndex, smIndex, rainIndex, tempIndex].some(i => i < 0))
    throw new Error('Header CSV tidak dikenali. Pastikan kolom Water Table, Soil Moisture, Rainfall, dan Temperature tersedia.')
  return lines.slice(1).map((line, idx) => {
    const c = parseCsvLine(line)
    return {
      day: dayIndex >= 0 ? Number(c[dayIndex]) || idx + 1 : idx + 1,
      wt: numeric(c[wtIndex]), sm: numeric(c[smIndex]),
      rain: numeric(c[rainIndex]), temp: numeric(c[tempIndex])
    }
  })
}

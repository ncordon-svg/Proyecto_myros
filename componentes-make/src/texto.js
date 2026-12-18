const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const partes = (iso) => (iso ? iso.slice(0, 10).split('-').map(Number) : null)

export const diaMes = (iso) => { const p = partes(iso); return p ? `${String(p[2]).padStart(2, '0')} ${MESES[p[1] - 1]}` : '' }
export const mesAno = (iso) => { const p = partes(iso); return p ? `${String(p[1]).padStart(2, '0')}/${p[0]}` : '—' }
export const fecha = (iso) => { const p = partes(iso); return p ? `${String(p[2]).padStart(2, '0')}/${String(p[1]).padStart(2, '0')}/${p[0]}` : '—' }
export const dos = (n) => String(n).padStart(2, '0')

// Para buscar sin tener en cuenta tildes ni mayúsculas
export const normal = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[«»"]/g, '').toLowerCase().trim()

export function distancia(a, b) {
  const m = a.length, n = b.length
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)])
  for (let j = 1; j <= n; j++) d[0][j] = j
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return d[m][n]
}

export const TIPO_NOMBRE = { termino: 'Término', tema: 'Tema', historia: 'Historia', recurso: 'Recurso' }
export const RELACION = { desarrolla: 'Desarrolla', recomienda: 'Recomienda', relacionado: 'Relacionado', para_saber_mas: 'Para saber más' }

export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`

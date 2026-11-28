export default defineNuxtPlugin(() => {
    const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' })

    // Converte o texto da célula em número, data ou texto
    const toValue = (td: HTMLElement | undefined): number | string => {
        const raw = (td?.dataset.sortValue ?? td?.textContent ?? '').trim()
        if (!raw) return ''

        // dd/mm/aaaa [hh:mm]
        const d = raw.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?$/)
        if (d) return new Date(+d[3], +d[2] - 1, +d[1], +(d[4] ?? 0), +(d[5] ?? 0)).getTime()

        // números (aceita 1.234,56 / R$ / %)
        const n = raw.replace(/[R$\s%]/g, '')
        if (/^-?\d{1,3}(\.\d{3})*(,\d+)?$/.test(n) || /^-?\d+(,\d+)?$/.test(n))
            return parseFloat(n.replace(/\./g, '').replace(',', '.'))
        if (/^-?\d+(\.\d+)?$/.test(n)) return parseFloat(n)

        return raw
    }

    const compare = (a: number | string, b: number | string) => {
        if (a === '' && b === '') return 0
        if (a === '') return 1 // vazios sempre no fim
        if (b === '') return -1
        if (typeof a === 'number' && typeof b === 'number') return a - b
        return collator.compare(String(a), String(b))
    }

    document.addEventListener('click', (e) => {
        const target = e.target as HTMLElement
        if (target.closest('a, button, input, select, label')) return

        const th = target.closest('table.table-sortable thead th.th-sortable') as HTMLTableCellElement | null
        if (!th) return

        const table = th.closest('table') as HTMLTableElement
        const tbody = table.tBodies[0]
        if (!tbody) return

        const rows = Array.from(tbody.rows)
        if (rows.length < 2 || rows.some(r => r.cells.length === 1 && r.cells[0].colSpan > 1)) return

        // guarda a ordem original (para o 3º clique)
        rows.forEach((r, i) => { if (!r.dataset.origIndex) r.dataset.origIndex = String(i) })

        // asc -> desc -> original
        const current = th.dataset.sort
        const next = !current ? 'asc' : current === 'asc' ? 'desc' : ''

        th.parentElement!.querySelectorAll('th').forEach((h) => {
            delete (h as HTMLElement).dataset.sort
            h.removeAttribute('aria-sort')
        })

        const idx = th.cellIndex
        if (next) {
            th.dataset.sort = next
            th.setAttribute('aria-sort', next === 'asc' ? 'ascending' : 'descending')
            const dir = next === 'asc' ? 1 : -1
            rows.sort((a, b) => dir * compare(toValue(a.cells[idx]), toValue(b.cells[idx])))
        } else {
            rows.sort((a, b) => +a.dataset.origIndex! - +b.dataset.origIndex!)
        }

        rows.forEach(r => tbody.appendChild(r))
    })
})
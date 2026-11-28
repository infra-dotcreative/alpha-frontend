export interface ToastOptions {
    title?: string
    message: string
    theme?: string                    // texto livre: success, danger, azure, primary, etc.
    icon?: string                     // opcional: 'brand-whatsapp' ou 'ti ti-brand-whatsapp'
    duration?: number                 // ms; 0 = não fecha sozinho (padrão: 5000)
    showTimer?: boolean               // opcional: barra + segundos restantes (ignorado se duration = 0)
    author?: string                   // opcional: quem enviou
    date?: Date | string | number     // opcional: data/hora do envio
}

export interface ToastItem {
    id: number
    title?: string
    message: string
    theme: string
    icon?: string
    duration: number
    showTimer: boolean
    expiresAt: number                 // timestamp; 0 = não expira
    author?: string
    date?: Date | string | number
}

export function useToast() {
    const toasts = useState<ToastItem[]>('app-toasts', () => [])
    const seq = useState<number>('app-toasts-seq', () => 0)

    function remove(id: number) {
        toasts.value = toasts.value.filter(t => t.id !== id)
    }

    function show(options: ToastOptions) {
        const duration = options.duration ?? 5000

        const item: ToastItem = {
            id: ++seq.value,
            title: options.title,
            message: options.message,
            theme: options.theme ?? 'primary',
            icon: options.icon,
            duration,
            showTimer: options.showTimer ?? false,
            expiresAt: duration > 0 ? Date.now() + duration : 0,
            author: options.author,
            date: options.date,
        }
        toasts.value.push(item)

        if (import.meta.client && duration > 0) {
            setTimeout(() => remove(item.id), duration)
        }
        return item.id
    }

    return { toasts, show, remove }
}
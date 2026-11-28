import type { Component } from 'vue'

export interface DrawerOptions {
    title?: string
    subtitle?: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
    side?: 'left' | 'right'
    props?: Record<string, unknown> // props repassadas ao componente interno
}

const state = reactive({
    open: false,
    key: 0, // força remontar o componente a cada abertura (form limpo)
    component: null as Component | null,
    options: {} as DrawerOptions,
})

let resolver: ((value: any) => void) | null = null

export function useDrawer() {
    function open<T = unknown>(component: Component, options: DrawerOptions = {}) {
        resolver?.(undefined) // se já havia um aberto, encerra a promessa anterior

        state.component = markRaw(component)
        state.options = options
        state.key++
        state.open = true

        return new Promise<T | undefined>((resolve) => {
            resolver = resolve
        })
    }

    function close(result?: unknown) {
        state.open = false
        resolver?.(result)
        resolver = null
    }

    return { state, open, close }
}
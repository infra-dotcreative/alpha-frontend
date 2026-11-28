export interface Usuario {
    nome: string
    email: string
    empresa: string
    roles: string[]
}

export const useUsuario = () => {
    const cookie = useCookie<Usuario | null>(USER_COOKIE)
    const usuario = computed(() => cookie.value ?? null)

    const iniciais = computed(() => {
        const base = usuario.value?.nome?.trim() || usuario.value?.email || ''
        const partes = base.split(/\s+/).filter(Boolean)
        const letras = partes.length > 1
            ? partes[0][0] + partes[partes.length - 1][0]
            : base.slice(0, 2)
        return letras.toUpperCase()
    })

    const temPapel = (papel: string) => !!usuario.value?.roles?.includes(papel)

    return { usuario, iniciais, temPapel }
}
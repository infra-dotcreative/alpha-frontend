export interface ApiError {
    property: string
    message: string
}

// Lê o corpo padronizado do backend. Se não houver (rede, CORS, 500 em HTML...), devolve um erro geral.
export const extrairErros = (e: any, padrao = 'Não foi possível concluir a operação.'): ApiError[] => {
    const lista = Array.isArray(e?.data?.errors) ? e.data.errors : []
    const erros: ApiError[] = lista
        .filter((x: any) => x?.message)
        .map((x: any) => ({ property: String(x.property ?? '').trim(), message: String(x.message) }))
    if (erros.length) return erros

    const semResposta = !e?.data && !e?.status && !e?.statusCode
    return [{ property: '', message: semResposta ? 'Não foi possível conectar ao servidor.' : padrao }]
}

/**
 * @param campos   chaves dos campos que o formulário exibe (ex.: ['email', 'senha'])
 * @param apelidos nomes que o backend usa para um campo, quando diferem da chave (ex.: { password: 'senha' })
 */
export const useFormErrors = (campos: string[], apelidos: Record<string, string> = {}) => {
    const porCampo = reactive<Record<string, string[]>>({})
    const gerais = ref<string[]>([])

    // comparação sem diferenciar maiúsculas/minúsculas
    const mapa = new Map<string, string>()
    campos.forEach(c => mapa.set(c.toLowerCase(), c))
    Object.entries(apelidos).forEach(([p, c]) => mapa.set(p.toLowerCase(), c))

    const limpar = (campo?: string) => {
        if (campo) {
            delete porCampo[campo]
            return
        }
        Object.keys(porCampo).forEach(k => delete porCampo[k])
        gerais.value = []
    }

    const definir = (erros: ApiError[]) => {
        limpar()
        for (const { property, message } of erros) {
            const campo = mapa.get(property.toLowerCase())
            if (campo) (porCampo[campo] ??= []).push(message)
            else gerais.value.push(message)
        }
    }

    const tratar = (e: any, padrao?: string) => definir(extrairErros(e, padrao))
    const definirCampo = (campo: string, message: string) => definir([{ property: campo, message }])
    const definirGeral = (message: string) => definir([{ property: '', message }])
    const erro = (campo: string) => porCampo[campo]?.[0]

    return { gerais, erro, limpar, tratar, definirCampo, definirGeral }
}
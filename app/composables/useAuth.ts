import type {Usuario} from "~/composables/registrations/useUsuario.ts";

interface ApiResult<T> {
    success?: boolean
    isSuccess?: boolean
    data: T
    errors: ApiError[]
}

export const USER_COOKIE = 'atlas_user'

interface LoginData {
    token: string
    name: string
    companyName: string
    login: string
    expiration: string
    roles: string[]
    policies: string[]
}

export const AUTH_COOKIE = 'atlas_token'

// Lê o "exp" (segundos) do payload do JWT, sem validar assinatura (isso é papel do backend).
const lerExp = (token: string): number | null => {
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
        const json = decodeURIComponent(
            atob(base64).split('').map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')
        )
        return JSON.parse(json).exp ?? null
    } catch {
        return null
    }
}

const expirado = (token: string) => {
    const exp = lerExp(token)
    return !exp || exp * 1000 <= Date.now()
}

export const mensagemErro = (e: any, padrao: string) => {
    const lista = e?.data?.errors ? Object.values(e.data.errors).flat() : []
    return e?.data?.message ?? (lista.length ? lista.join(' ') : null) ?? e?.data?.title ?? padrao
}

export const useAuth = () => {
    const { public: { apiBase } } = useRuntimeConfig()

    // Função (e não computed), para sempre ler o cookie atual, inclusive no middleware.
    const estaAutenticado = () => {
        const token = useCookie<string | null>(AUTH_COOKIE).value
        return !!token && !expirado(token)
    }

    const guardarSessao = (data: LoginData, lembrar: boolean) => {
        const exp = lerExp(data.token)
        const opcoes = {
            path: '/',
            sameSite: 'lax' as const,
            secure: !import.meta.dev,
            expires: lembrar && exp ? new Date(exp * 1000) : undefined,
        }
        useCookie<string | null>(AUTH_COOKIE, opcoes).value = data.token
        useCookie<Usuario | null>(USER_COOKIE, opcoes).value = {
            nome: data.name,
            email: data.login,
            empresa: data.companyName,
            roles: data.roles ?? [],
        }
    }

    const sair = async () => {
        useCookie<string | null>(AUTH_COOKIE).value = null
        useCookie<Usuario | null>(USER_COOKIE).value = null
        clearNuxtData() // descarta dados em cache de useFetch/useAsyncData do usuário anterior
        await navigateTo('/login')
    }

    const solicitarCodigo = (email: string) =>
        $fetch(`${apiBase}/api/core/users/get-temporary-auth-code?email=${email}`, { method: 'GET' })

    const processarLogin = (r: ApiResult<LoginData>, lembrar: boolean) => {
        const ok = r.success ?? r.isSuccess
        // Se o backend responder 200 com falha, repassa o corpo no mesmo formato de um erro HTTP.
        if (!ok || !r.data?.token) throw { data: r }
        guardarSessao(r.data, lembrar)
    }

    const entrarComSenha = async (email: string, senha: string, lembrar: boolean) => {
        const r = await $fetch<ApiResult<LoginData>>(`${apiBase}/api/CORE/users/login`, {   // mantenha a sua rota real
            method: 'POST',
            body: { login: email, password: senha, loginMethod: 1 },                                       // e os seus nomes de campo
        })
        processarLogin(r, lembrar)
    }

    const entrarComCodigo = async (email: string, codigo: string, lembrar: boolean) => {
        const r = await $fetch<ApiResult<LoginData>>(`${apiBase}/api/CORE/users/login`, {
            method: 'POST',
            body: { login: email, password: codigo, loginMethod: 2 },
        })
        processarLogin(r, lembrar)
    }

    return { estaAutenticado, solicitarCodigo, entrarComSenha, entrarComCodigo, sair }
}
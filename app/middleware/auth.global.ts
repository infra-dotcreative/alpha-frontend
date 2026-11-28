const rotasPublicas = ['/login', '/esqueci-senha']

export default defineNuxtRouteMiddleware((to) => {
    const { estaAutenticado } = useAuth()
    const logado = estaAutenticado()
    const publica = rotasPublicas.includes(to.path)

    if (!logado && !publica) {
        useCookie<string | null>(AUTH_COOKIE).value = null
        useCookie<Usuario | null>(USER_COOKIE).value = null
        return navigateTo('/login')
    }

    if (logado && to.path === '/login') return navigateTo('/')
})
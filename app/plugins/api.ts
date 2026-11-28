export default defineNuxtPlugin(() => {
    const { public: { apiBase } } = useRuntimeConfig()

    const api = $fetch.create({
        baseURL: apiBase,
        onRequest({ options }) {
            const token = useCookie<string | null>(AUTH_COOKIE).value
            if (token) {
                const headers = new Headers(options.headers)
                headers.set('Authorization', `Bearer ${token}`)
                options.headers = headers
            }
        },
        async onResponseError({ response }) {
            if (response.status === 401) {
                useCookie<string | null>(AUTH_COOKIE).value = null
                await navigateTo('/login')
            }
        },
    })

    return { provide: { api } }
})
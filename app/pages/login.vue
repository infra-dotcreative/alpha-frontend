<script setup lang="ts">
definePageMeta({ layout: false })
useHead({ title: 'Atlas :: Acesse sua conta' })

const { solicitarCodigo, entrarComSenha, entrarComCodigo } = useAuth()

const { gerais: errosGerais, erro: erroDe, limpar: limparErros, tratar: tratarErros,
  definirCampo, definirGeral } = useFormErrors(
    ['email', 'senha', 'codigo'],
    // nomes que o backend usa quando diferem da chave. Ajuste conforme os payloads reais, ex.:
    // { password: 'senha', accessCode: 'codigo' }
)

const form = reactive({ email: '', senha: '', lembrar: false })
const mostrarSenha = ref(false)
const carregando = ref(false)
//const erro = ref('')
const loginMethod = ref(0) // 0 escolha; 1 senha; 2 código único

const TAMANHO_CODIGO = 6
const codigo = ref<string[]>(Array(TAMANHO_CODIGO).fill(''))
const campos = ref<HTMLInputElement[]>([])
const espera = ref(0) // segundos para poder reenviar o código
let timer: ReturnType<typeof setInterval> | undefined

const validarEmail = () => {
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
    definirCampo('email', 'Informe um e-mail válido para continuar.')
    return false
  }
  limparErros()
  return true
}

const iniciarEspera = () => {
  espera.value = (60*5)
  clearInterval(timer)
  timer = setInterval(() => {
    if (--espera.value <= 0) clearInterval(timer)
  }, 1000)
}
onBeforeUnmount(() => clearInterval(timer))

const escolherSenha = () => {
  if (validarEmail()) loginMethod.value = 1
}

const escolherCodigo = async () => {
  if (!validarEmail()) return
  carregando.value = true
  try {
    await solicitarCodigo(form.email.trim())
    codigo.value = Array(TAMANHO_CODIGO).fill('')
    loginMethod.value = 2
    iniciarEspera()
    await nextTick()
    campos.value[0]?.focus()
  } catch (e) {
    tratarErros(e, 'Não foi possível enviar o código. Tente novamente.')
    //erro.value = mensagemErro(e, 'Não foi possível enviar o código. Tente novamente.')
  } finally {
    carregando.value = false
  }
}

const voltar = () => {
  loginMethod.value = 0
  limparErros()
  // erro.value = ''
  form.senha = ''
  codigo.value = Array(TAMANHO_CODIGO).fill('')
}

// --- campos do código ---
const normalizar = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '')

const aoDigitar = (i: number, e: Event) => {
  limparErros('codigo')
  const el = e.target as HTMLInputElement
  const valor = normalizar(el.value).slice(-1)
  codigo.value[i] = valor
  el.value = valor
  if (valor && i < TAMANHO_CODIGO - 1) campos.value[i + 1]?.focus()
}
const aoApagar = (i: number, e: KeyboardEvent) => {
  limparErros('codigo')
  if (e.key === 'Backspace' && !codigo.value[i] && i > 0) campos.value[i - 1]?.focus()
}
const aoColar = (e: ClipboardEvent) => {
  limparErros('codigo')
  e.preventDefault()
  const texto = normalizar(e.clipboardData?.getData('text') ?? '').slice(0, TAMANHO_CODIGO)
  codigo.value = Array.from({ length: TAMANHO_CODIGO }, (_, i) => texto[i] ?? '')
  campos.value[Math.min(texto.length, TAMANHO_CODIGO - 1)]?.focus()
}

const entrar = async () => {
  if (loginMethod.value === 0) return escolherSenha()
  limparErros()
  // // erro.value = ''

  if (loginMethod.value === 1 && !form.senha) {
    // erro.value = 'Informe sua senha para continuar.'
    return
  }
  const codigoDigitado = codigo.value.join('')
  if (loginMethod.value === 2 && codigoDigitado.length < TAMANHO_CODIGO) {
    // erro.value = 'Informe o código de acesso completo.'
    return
  }

  carregando.value = true
  try {
    if (loginMethod.value === 1) {
      await entrarComSenha(form.email.trim(), form.senha, form.lembrar)
    } else {
      await entrarComCodigo(form.email.trim(), codigoDigitado, form.lembrar)
    }
    await navigateTo('/')
  } catch (e) {
    tratarErros(e, 'Não foi possível entrar. Verifique seus dados e tente novamente.')
    // erro.value = mensagemErro(e, 'Não foi possível entrar. Verifique seus dados e tente novamente.')
  } finally {
    carregando.value = false
  }
}
</script>

<template>
  <div class="page">
    <div class="row g-0 flex-fill">
      <!-- Formulário -->
      <div class="col-12 col-lg-6 col-xl-4 border-top-wide border-primary d-flex flex-column justify-content-center">
        <div class="container container-tight my-5 px-lg-5">
          <div class="text-center mb-4">
            <span class="h1 m-0 text-primary">άτλας</span>
          </div>

          <h2 class="h3 text-center mb-4">Acesse sua conta</h2>

          <form novalidate @submit.prevent="entrar">
            <div v-if="errosGerais.length" class="alert alert-danger" role="alert">
              <div v-for="(m, i) in errosGerais" :key="i">{{ m }}</div>
            </div>

            <div class="mb-3">
              <label class="form-label" for="email">E-mail</label>
              <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  class="form-control form-control-lg"
                  :readonly="loginMethod !== 0"
                  placeholder="voce@empresa.com"
                  autocomplete="email"
                  @input="limparErros('email')"
              >
              <div class="invalid-feedback">{{ erroDe('email') }}</div>
            </div>

            <div v-if="loginMethod === 2" class="mb-3">
              <label class="form-label d-block mb-1">CÓDIGO DE ACESSO ÚNICO</label>
              <small class="text-secondary d-block mb-2">Informe o código que foi enviado para o seu e-mail.</small>
              <div class="row g-2" @paste="aoColar">
                <div v-for="(_, i) in codigo" :key="i" class="col">
                  <input :ref="el => (campos[i] = el as HTMLInputElement)"
                         :value="codigo[i]" type="text" maxlength="1"
                         autocomplete="one-time-code" class="form-control text-center"
                         :name="`access-code-part-${i + 1}`"
                         @input="aoDigitar(i, $event)" @keydown="aoApagar(i, $event)"
                         :class="{ 'is-invalid': erroDe('codigo') }"
                  >
                </div>
              </div>
              <div v-if="erroDe('codigo')" class="text-danger small mt-1">{{ erroDe('codigo') }}</div>
              <button type="button" class="btn btn-link p-0 mt-2"
                      :disabled="espera > 0 || carregando" @click="escolherCodigo">
                {{ espera > 0 ? `Reenviar código em ${(espera/60).toFixed(2)} minutos` : 'Reenviar código' }}
              </button>
            </div>

            <div v-if="loginMethod === 1">
              <label class="form-label" for="senha">
                Senha
                <span class="form-label-description">
                  <NuxtLink to="/esqueci-senha">Esqueci minha senha</NuxtLink>
                </span>
              </label>
              <div class="input-group input-group-flat">
                <input
                    id="senha"
                    v-model="form.senha"
                    :type="mostrarSenha ? 'text' : 'password'"
                    class="form-control"
                    :class="{ 'is-invalid': erroDe('senha') }" @input="limparErros('senha')"
                placeholder="Sua senha"
                    autocomplete="current-password"
                >
                <span class="input-group-text">
                  <button
                      type="button"
                      class="btn btn-link link-secondary p-0 lh-1"
                      :aria-label="mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'"
                      :aria-pressed="mostrarSenha"
                      @click="mostrarSenha = !mostrarSenha"
                  >
                    <svg v-if="!mostrarSenha" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" />
                      <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" />
                      <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" />
                      <path d="M3 3l18 18" />
                    </svg>
                  </button>
                </span>
              </div>
              <div v-if="erroDe('senha')" class="invalid-feedback d-block">{{ erroDe('senha') }}</div>
            </div>

            <div class="form-footer" v-if="loginMethod === 0">
              <button type="button" class="btn btn-primary w-100" :disabled="carregando" @click="escolherSenha">
                Entrar com a minha senha
              </button>
              <button type="button" class="btn btn-outline-primary w-100 mt-3"
                      :class="{ 'btn-loading': carregando }" :disabled="carregando" @click="escolherCodigo">
                Entrar com código de acesso único
              </button>
            </div>

            <div class="form-footer" v-else>
              <button type="submit" class="btn btn-primary w-100"
                      :class="{ 'btn-loading': carregando }" :disabled="carregando">
                Entrar
              </button>
              <button type="button" class="btn btn-link w-100 mt-2" @click="voltar">
                Usar outro método de acesso
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Capa -->
      <div class="col-12 col-lg-6 col-xl-8 d-none d-lg-block">
        <div class="login-cover h-100 min-vh-100" role="presentation" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Capa sóbria em tons de azul, sem imagem externa. */
.login-cover {
  background:
      linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px) 0 0 / 48px 48px,
      linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px) 0 0 / 48px 48px,
      linear-gradient(135deg, #0c2748 0%, #14407a 55%, #1f5aa6 100%);
}
</style>
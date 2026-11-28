<script setup lang="ts">

definePageMeta({ title: 'Painel', pretitle: 'Visão geral' })

type Role = 'user' | 'athena'

interface Message {
  id: string
  role: Role
  text: string
  sentAt: string
}

interface Conversation {
  id: string
  title: string
  updatedAt: string
  messages: Message[]
}

useHead({ title: 'Athena' })

const STORAGE_KEY = 'atlas:athena:conversations'
const COLLAPSED_KEY = 'atlas:athena:history-collapsed'

const conversations = ref<Conversation[]>([])
const activeId = ref<string | null>(null)
const collapsed = ref(false)
const search = ref('')
const draft = ref('')
const typing = reactive(new Set<string>())
const hydrated = ref(false)

const listEl = ref<HTMLElement | null>(null)
const inputEl = ref<HTMLTextAreaElement | null>(null)

const suggestions = [
  'Quais clientes estão sem contato há 30 dias?',
  'Resuma os cadastros de fornecedores',
  'Como atualizo os dados da minha empresa?',
]

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
const isMobile = () => window.matchMedia('(max-width: 767.98px)').matches

const active = computed(() => conversations.value.find((c) => c.id === activeId.value) ?? null)
const messages = computed(() => active.value?.messages ?? [])
const isTyping = computed(() => !!activeId.value && typing.has(activeId.value))

/* ---------- Histórico agrupado por data ---------- */
const groups = computed(() => {
  const query = search.value.trim().toLowerCase()
  const startToday = new Date()
  startToday.setHours(0, 0, 0, 0)
  const today = startToday.getTime()
  const yesterday = today - 86_400_000

  const buckets: Record<string, Conversation[]> = { Hoje: [], Ontem: [], Anteriores: [] }

  const sorted = conversations.value
    .filter((c) => !query || c.title.toLowerCase().includes(query))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

  for (const conversation of sorted) {
    const time = new Date(conversation.updatedAt).getTime()
    const key = time >= today ? 'Hoje' : time >= yesterday ? 'Ontem' : 'Anteriores'
    buckets[key].push(conversation)
  }

  return Object.entries(buckets)
    .filter(([, items]) => items.length)
    .map(([label, items]) => ({ label, items }))
})

/* ---------- Formatação ---------- */
const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

function formatStamp(iso: string) {
  const date = new Date(iso)
  const isToday = date.toDateString() === new Date().toDateString()
  return isToday
    ? formatTime(iso)
    : date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
}

/* ---------- Persistência (somente no cliente) ---------- */
onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) conversations.value = JSON.parse(saved)
    collapsed.value = localStorage.getItem(COLLAPSED_KEY) === '1'
  } catch {
    conversations.value = []
  }
  if (isMobile()) collapsed.value = true
  hydrated.value = true
})

watch(
  conversations,
  (value) => {
    if (!hydrated.value) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    } catch {
      /* armazenamento indisponível ou cheio: segue sem persistir */
    }
  },
  { deep: true },
)

/* ---------- Interface ---------- */
async function scrollToBottom(smooth = true) {
  await nextTick()
  listEl.value?.scrollTo({
    top: listEl.value.scrollHeight,
    behavior: smooth ? 'smooth' : 'auto',
  })
}

function resizeInput() {
  const el = inputEl.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = `${Math.min(el.scrollHeight, 160)}px`
}

function toggleHistory() {
  collapsed.value = !collapsed.value
  try {
    localStorage.setItem(COLLAPSED_KEY, collapsed.value ? '1' : '0')
  } catch {
    /* ignora */
  }
}

watch(activeId, () => scrollToBottom(false))

/* ---------- Conversas ---------- */
function newConversation() {
  activeId.value = null
  draft.value = ''
  if (isMobile()) collapsed.value = true
  nextTick(() => {
    resizeInput()
    inputEl.value?.focus()
  })
}

function selectConversation(id: string) {
  activeId.value = id
  if (isMobile()) collapsed.value = true
}

function removeConversation(id: string) {
  if (!window.confirm('Excluir esta conversa? Essa ação não pode ser desfeita.')) return
  conversations.value = conversations.value.filter((c) => c.id !== id)
  if (activeId.value === id) activeId.value = null
}

function addMessage(conversationId: string, role: Role, text: string) {
  const conversation = conversations.value.find((c) => c.id === conversationId)
  if (!conversation) return // conversa excluída enquanto a Athena respondia
  const sentAt = new Date().toISOString()
  conversation.messages.push({ id: uid(), role, text, sentAt })
  conversation.updatedAt = sentAt
  if (conversationId === activeId.value) scrollToBottom()
}

/**
 * Ponto de integração com o backend da Athena.
 * Troque o corpo desta função pela chamada real (ex.: $fetch('/api/athena', ...)).
 */
async function askAthena(prompt: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  return `Recebi sua pergunta: "${prompt}". Esta é uma resposta de exemplo; conecte a Athena ao seu backend em askAthena().`
}

async function send(text: string = draft.value) {
  const content = text.trim()
  if (!content || isTyping.value) return

  let id = activeId.value
  if (!id) {
    id = uid()
    const title = content.length > 48 ? `${content.slice(0, 48).trim()}…` : content
    conversations.value.unshift({
      id,
      title,
      updatedAt: new Date().toISOString(),
      messages: [],
    })
    activeId.value = id
  }

  addMessage(id, 'user', content)
  draft.value = ''
  await nextTick()
  resizeInput()

  typing.add(id)
  try {
    addMessage(id, 'athena', await askAthena(content))
  } catch {
    addMessage(id, 'athena', 'Não consegui responder agora. Tente novamente em instantes.')
  } finally {
    typing.delete(id)
    if (id === activeId.value) inputEl.value?.focus()
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault()
    send()
  }
}
</script>

<template>
  <div>
    <div class="card athena" :class="{ 'is-collapsed': collapsed }">
      <div v-if="!collapsed" class="athena-backdrop" @click="toggleHistory" />

      <!-- Histórico -->
      <aside
        id="athena-history"
        class="athena-history"
        :inert="collapsed"
        aria-label="Histórico de conversas"
      >
        <div class="athena-history-inner">
          <div class="p-3 border-bottom">
            <button type="button" class="btn btn-primary w-100" @click="newConversation">
              <i class="ti ti-plus icon" />
              Nova conversa
            </button>
            <div class="input-icon mt-3">
              <span class="input-icon-addon"><i class="ti ti-search icon" /></span>
              <input
                v-model="search"
                type="search"
                class="form-control"
                placeholder="Buscar conversas"
                aria-label="Buscar conversas"
              />
            </div>
          </div>

          <nav class="athena-history-list p-2">
            <p
              v-if="!conversations.length"
              class="text-secondary small text-center mt-4 mb-0 px-3"
            >
              Suas conversas com a Athena aparecem aqui.
            </p>
            <p
              v-else-if="!groups.length"
              class="text-secondary small text-center mt-4 mb-0 px-3"
            >
              Nenhuma conversa encontrada.
            </p>

            <section v-for="group in groups" :key="group.label" class="mb-2">
              <h3 class="athena-group-title">{{ group.label }}</h3>
              <ul class="list-unstyled m-0">
                <li
                  v-for="conversation in group.items"
                  :key="conversation.id"
                  class="athena-item"
                  :class="{ 'is-active': conversation.id === activeId }"
                >
                  <button
                    type="button"
                    class="athena-item-main"
                    :aria-current="conversation.id === activeId ? 'true' : undefined"
                    @click="selectConversation(conversation.id)"
                  >
                    <span class="athena-item-title">{{ conversation.title }}</span>
                    <span class="athena-item-meta">{{ formatStamp(conversation.updatedAt) }}</span>
                  </button>
                  <button
                    type="button"
                    class="btn btn-icon btn-sm btn-ghost-danger athena-item-delete"
                    aria-label="Excluir conversa"
                    @click="removeConversation(conversation.id)"
                  >
                    <i class="ti ti-trash icon" />
                  </button>
                </li>
              </ul>
            </section>
          </nav>
        </div>
      </aside>

      <!-- Conversa -->
      <section class="athena-chat">
        <div class="card-header">
          <div class="d-flex align-items-center gap-3">
            <button
              type="button"
              class="btn btn-icon btn-ghost-secondary"
              :aria-expanded="!collapsed"
              aria-controls="athena-history"
              :aria-label="collapsed ? 'Mostrar histórico' : 'Ocultar histórico'"
              @click="toggleHistory"
            >
              <i
                class="ti icon"
                :class="collapsed ? 'ti-layout-sidebar-left-expand' : 'ti-layout-sidebar-left-collapse'"
              />
            </button>
            <span class="avatar avatar-md bg-primary-lt">
              <i class="ti ti-sparkles icon" />
            </span>
            <div class="min-w-0">
              <div class="fw-bold">Athena</div>
              <div class="text-secondary small">
                <span class="status-dot status-dot-animated bg-green me-1" />
                Online
              </div>
            </div>
          </div>
        </div>

        <div
          ref="listEl"
          class="card-body athena-messages"
          role="log"
          aria-live="polite"
          aria-label="Conversa com a Athena"
        >
          <div v-if="!messages.length" class="empty">
            <div class="empty-icon">
              <i class="ti ti-message-chatbot icon" />
            </div>
            <p class="empty-title">Comece uma conversa com a Athena</p>
            <p class="empty-subtitle text-secondary">
              Pergunte sobre clientes, fornecedores, usuários ou configurações.
            </p>
            <div class="empty-action d-flex flex-wrap justify-content-center gap-2">
              <button
                v-for="suggestion in suggestions"
                :key="suggestion"
                type="button"
                class="btn btn-outline-primary btn-pill"
                @click="send(suggestion)"
              >
                {{ suggestion }}
              </button>
            </div>
          </div>

          <template v-else>
            <div
              v-for="message in messages"
              :key="message.id"
              class="athena-row"
              :class="{ 'is-user': message.role === 'user' }"
            >
              <span v-if="message.role === 'athena'" class="avatar avatar-sm bg-primary-lt">
                <i class="ti ti-sparkles icon" />
              </span>
              <div class="athena-bubble">
                <div class="athena-text">{{ message.text }}</div>
                <div class="athena-time">{{ formatTime(message.sentAt) }}</div>
              </div>
            </div>

            <div v-if="isTyping" class="athena-row" aria-label="Athena está digitando">
              <span class="avatar avatar-sm bg-primary-lt">
                <i class="ti ti-sparkles icon" />
              </span>
              <div class="athena-bubble athena-typing">
                <span /><span /><span />
              </div>
            </div>
          </template>
        </div>

        <div class="card-footer">
          <form class="d-flex align-items-end gap-2" @submit.prevent="send()">
            <textarea
              ref="inputEl"
              v-model="draft"
              class="form-control"
              rows="1"
              placeholder="Escreva sua mensagem"
              aria-label="Mensagem para a Athena"
              @keydown="onKeydown"
              @input="resizeInput"
            />
            <button
              type="submit"
              class="btn btn-primary"
              :disabled="!draft.trim() || isTyping"
            >
              <i class="ti ti-send icon" />
              Enviar
            </button>
          </form>
          <div class="text-secondary small mt-2">
            Enter envia a mensagem. Shift + Enter cria uma nova linha.
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.athena {
  position: relative;
  flex-direction: row;
  overflow: hidden;
  height: calc(100dvh - 12rem);
  min-height: 28rem;
}

/* ---- Histórico ---- */
.athena-history {
  flex: none;
  width: 18rem;
  overflow: hidden;
  border-right: 1px solid var(--tblr-border-color);
  background: var(--tblr-bg-surface);
  transition: width 0.25s ease, border-color 0.25s ease;
}

.is-collapsed .athena-history {
  width: 0;
  border-right-color: transparent;
}

.athena-history-inner {
  display: flex;
  flex-direction: column;
  width: 18rem; /* largura fixa: o conteúdo não reflui durante a animação */
  height: 100%;
}

.athena-history-list {
  flex: 1;
  overflow-y: auto;
}

.athena-group-title {
  margin: 0.5rem 0.5rem 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--tblr-secondary);
}

.athena-item {
  position: relative;
  display: flex;
  align-items: center;
  border-radius: var(--tblr-border-radius);
}

.athena-item:hover,
.athena-item:focus-within {
  background: var(--tblr-bg-surface-secondary);
}

.athena-item.is-active {
  background: var(--tblr-primary-lt, rgba(32, 107, 196, 0.1));
}

.athena-item-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  padding: 0.5rem 0.625rem;
  border: 0;
  background: none;
  text-align: left;
  color: inherit;
  cursor: pointer;
  border-radius: inherit;
}

.athena-item-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.875rem;
}

.athena-item.is-active .athena-item-title {
  font-weight: 600;
}

.athena-item-meta {
  font-size: 0.75rem;
  color: var(--tblr-secondary);
}

.athena-item-delete {
  position: absolute;
  right: 0.375rem;
  top: 50%;
  transform: translateY(-50%);
  opacity: 0;
  transition: opacity 0.15s ease;
}

.athena-item:hover .athena-item-delete,
.athena-item:focus-within .athena-item-delete {
  opacity: 1;
}

@media (hover: none) {
  .athena-item-delete {
    opacity: 1;
  }
  .athena-item-main {
    padding-right: 2.5rem;
  }
}

.athena-backdrop {
  display: none;
}

/* ---- Conversa ---- */
.athena-chat {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.athena-messages {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.athena-row {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  max-width: min(46rem, 85%);
}

.athena-row.is-user {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.athena-bubble {
  padding: 0.625rem 0.875rem;
  border-radius: var(--tblr-border-radius-lg, 0.5rem);
  border-bottom-left-radius: 0.125rem;
  background: var(--tblr-bg-surface-secondary, #f6f8fb);
  border: 1px solid var(--tblr-border-color);
}

.is-user .athena-bubble {
  border-radius: var(--tblr-border-radius-lg, 0.5rem);
  border-bottom-right-radius: 0.125rem;
  background: var(--tblr-primary);
  border-color: var(--tblr-primary);
  color: var(--tblr-primary-fg, #fff);
}

.athena-text {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.athena-time {
  margin-top: 0.25rem;
  font-size: 0.75rem;
  opacity: 0.65;
  text-align: right;
}

.athena-typing {
  display: flex;
  gap: 0.25rem;
  padding: 0.875rem 1rem;
}

.athena-typing span {
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 50%;
  background: var(--tblr-secondary);
  animation: athena-blink 1.2s infinite ease-in-out;
}

.athena-typing span:nth-child(2) {
  animation-delay: 0.15s;
}

.athena-typing span:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes athena-blink {
  0%,
  80%,
  100% {
    opacity: 0.25;
  }
  40% {
    opacity: 1;
  }
}

textarea.form-control {
  resize: none;
  max-height: 10rem;
}

/* ---- Telas pequenas: o histórico vira painel sobreposto ---- */
@media (max-width: 767.98px) {
  .athena-history {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 6;
    max-width: 85%;
    box-shadow: 0 0 2rem rgba(0, 0, 0, 0.2);
  }

  .is-collapsed .athena-history {
    box-shadow: none;
  }

  .athena-backdrop {
    display: block;
    position: absolute;
    inset: 0;
    z-index: 5;
    background: rgba(0, 0, 0, 0.35);
  }
}

@media (prefers-reduced-motion: reduce) {
  .athena-history,
  .athena-item-delete {
    transition: none;
  }

  .athena-typing span {
    animation: none;
    opacity: 0.6;
  }
}
</style>
<script setup lang="ts">
type ContactRequest = {
  id: string
  name: string
  email: string
  phone: string
  message: string
  createdAt: string
}

const form = reactive({
  name: '',
  email: '',
  phone: '',
  message: ''
})
const errors = reactive({
  name: '',
  email: '',
  message: ''
})
const sent = ref(false)
const { state, save } = useLocalStore<ContactRequest[]>('jeito-contatos', [])

function validate() {
  errors.name = form.name.trim().length < 2 ? 'Informe o seu nome.' : ''
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'Informe um e-mail válido.'
  errors.message = form.message.trim().length < 12 ? 'Conte um pouco mais sobre o pedido.' : ''
  return !errors.name && !errors.email && !errors.message
}

function submit() {
  sent.value = false
  if (!validate()) return

  const entry: ContactRequest = {
    id: `JD-${Date.now().toString().slice(-6)}`,
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    message: form.message.trim(),
    createdAt: new Date().toISOString()
  }

  save([entry, ...state.value])
  form.name = ''
  form.email = ''
  form.phone = ''
  form.message = ''
  sent.value = true
}

function formatDate(value: string) {
  return new Date(value).toLocaleString('pt-BR')
}

useSeoMeta({
  title: 'Contato',
  description: 'Envie um pedido de conversa para a Jeito Digital.'
})
</script>

<template>
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">Contato</p>
      <h1>Conte o momento do negócio. A gente responde com o próximo passo.</h1>
      <p class="lead">O pedido fica registrado neste navegador, com um número de protocolo.</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <form class="card form-card" @submit.prevent="submit">
        <label for="name">Nome</label>
        <input id="name" v-model="form.name" autocomplete="name" />
        <p v-if="errors.name" class="field-error">{{ errors.name }}</p>

        <label for="email">E-mail</label>
        <input id="email" v-model="form.email" type="email" autocomplete="email" />
        <p v-if="errors.email" class="field-error">{{ errors.email }}</p>

        <label for="phone">Telefone</label>
        <input id="phone" v-model="form.phone" autocomplete="tel" />

        <label for="message">Mensagem</label>
        <textarea id="message" v-model="form.message" />
        <p v-if="errors.message" class="field-error">{{ errors.message }}</p>

        <div class="actions">
          <button class="btn btn-primary" type="submit">Enviar pedido</button>
        </div>
        <p v-if="sent" class="notice">Pedido registrado. Guarde o protocolo na lista ao lado.</p>
      </form>

      <aside class="card">
        <h2>Pedidos neste navegador</h2>
        <p v-if="!state.length" class="muted">Nenhum pedido enviado ainda.</p>
        <article v-for="item in state" :key="item.id" style="margin-bottom: 1rem">
          <strong>{{ item.id }}</strong>
          <p class="muted">{{ item.name }} · {{ formatDate(item.createdAt) }}</p>
          <p>{{ item.message }}</p>
        </article>
      </aside>
    </div>
  </section>
</template>

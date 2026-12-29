<script setup lang="ts">
import {
  areaLabels,
  diagnosticBand,
  diagnosticQuestions,
  recommendedServices,
  scoreDiagnostic,
  type DiagnosticAnswers
} from '~/data/diagnostic'
import { services } from '~/data/services'

const step = ref(0)
const answers = reactive<DiagnosticAnswers>({})
const finished = ref(false)
const { state, save } = useLocalStore<{ answers: DiagnosticAnswers; finished: boolean } | null>(
  'jeito-diagnostico',
  null
)

onMounted(() => {
  if (state.value?.answers) {
    Object.assign(answers, state.value.answers)
    finished.value = Boolean(state.value.finished)
    if (finished.value) step.value = diagnosticQuestions.length - 1
  }
})

const question = computed(() => diagnosticQuestions[step.value])
const progress = computed(() => ((step.value + (finished.value ? 1 : 0)) / diagnosticQuestions.length) * 100)
const result = computed(() => scoreDiagnostic(answers))
const band = computed(() => diagnosticBand(result.value.percent))
const recommended = computed(() =>
  services.filter((service) => recommendedServices(answers).includes(service.id))
)

function choose(optionId: string) {
  answers[question.value.id] = optionId
  save({ answers: { ...answers }, finished: false })
}

function next() {
  if (!answers[question.value.id]) return
  if (step.value === diagnosticQuestions.length - 1) {
    finished.value = true
    save({ answers: { ...answers }, finished: true })
    return
  }
  step.value += 1
}

function back() {
  if (finished.value) {
    finished.value = false
    return
  }
  if (step.value > 0) step.value -= 1
}

function restart() {
  for (const key of Object.keys(answers)) delete answers[key]
  step.value = 0
  finished.value = false
  save({ answers: {}, finished: false })
}

useSeoMeta({
  title: 'Diagnóstico',
  description: 'Diagnóstico gratuito de presença digital para pequenos negócios.'
})
</script>

<template>
  <section class="page-hero">
    <div class="wrap">
      <p class="kicker">Diagnóstico</p>
      <h1>Oito perguntas para ver onde a presença trava.</h1>
      <p class="lead">O resultado fica salvo neste navegador. Não pedimos cadastro.</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap quiz">
      <div class="card">
        <template v-if="!finished">
          <p class="kicker">{{ areaLabels[question.area] }} · {{ step + 1 }} de {{ diagnosticQuestions.length }}</p>
          <h2>{{ question.prompt }}</h2>
          <p class="muted">{{ question.help }}</p>
          <div class="progress"><span :style="{ width: `${progress}%` }" /></div>
          <button
            v-for="option in question.options"
            :key="option.id"
            class="option"
            :class="{ selected: answers[question.id] === option.id }"
            type="button"
            @click="choose(option.id)"
          >
            {{ option.label }}
          </button>
          <div class="actions">
            <button class="btn btn-ghost" type="button" :disabled="step === 0" @click="back">Voltar</button>
            <button class="btn btn-primary" type="button" :disabled="!answers[question.id]" @click="next">
              {{ step === diagnosticQuestions.length - 1 ? 'Ver resultado' : 'Continuar' }}
            </button>
          </div>
        </template>

        <template v-else>
          <p class="kicker">Resultado</p>
          <p class="score">{{ result.percent }}</p>
          <h2>{{ band.title }}</h2>
          <p>{{ band.text }}</p>
          <div v-for="(label, key) in areaLabels" :key="key" style="margin-bottom: 0.8rem">
            <p class="muted">{{ label }} · {{ result.areas[key] }}/{{ result.areaMax[key] }}</p>
            <div class="bar">
              <span :style="{ width: `${(result.areas[key] / result.areaMax[key]) * 100}%` }" />
            </div>
          </div>
          <div class="actions">
            <button class="btn btn-ghost" type="button" @click="back">Revisar respostas</button>
            <button class="btn btn-ghost" type="button" @click="restart">Refazer</button>
            <NuxtLink class="btn btn-primary" to="/orcamento">Levar para o orçamento</NuxtLink>
          </div>
        </template>
      </div>

      <aside class="card">
        <h2>Como ler o resultado</h2>
        <p class="muted">
          A pontuação vai de 0 a 100 e olha presença, clareza, contato e rotina. A recomendação abaixo
          muda conforme as respostas.
        </p>
        <div v-if="finished">
          <h3>Serviços sugeridos</h3>
          <ul class="list">
            <li v-for="service in recommended" :key="service.id">{{ service.name }}</li>
          </ul>
        </div>
        <p v-else class="muted">Responda até o fim para ver a recomendação.</p>
      </aside>
    </div>
  </section>
</template>

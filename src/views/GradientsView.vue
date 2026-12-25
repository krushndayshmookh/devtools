<template>
  <div
    class="gradients mx-auto flex max-w-screen-2xl flex-col gap-3 p-3 sm:p-4 lg:grid lg:h-[calc(100dvh-4rem)] lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-4"
  >
    <h1 class="sr-only">Gradients</h1>

    <!-- Step 1: pick a gradient -->
    <section class="lg:flex lg:min-h-0 lg:flex-col" aria-labelledby="picker-heading">
      <div class="flex items-baseline justify-between gap-2">
        <h2 id="picker-heading" class="font-semibold">Pick a gradient</h2>
        <p class="text-sm text-base-content/80" role="status">
          {{ filtered.length === gradients.length ? `${gradients.length} gradients` : `${filtered.length} of ${gradients.length}` }}
        </p>
      </div>
      <div class="relative mt-2">
        <label for="gradient-search" class="sr-only">Search gradients</label>
        <input
          id="gradient-search"
          ref="searchInput"
          v-model="query"
          type="search"
          autocomplete="off"
          spellcheck="false"
          placeholder="Search by name, colour or hex"
          class="input input-bordered h-11 w-full pr-10 placeholder:text-base-content/70"
          @keydown.esc="query = ''"
        />
        <kbd
          v-if="!query"
          class="kbd kbd-sm pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 lg:inline-flex"
          aria-hidden="true"
          >/</kbd
        >
      </div>

      <div
        v-if="filtered.length"
        ref="swatchGrid"
        role="radiogroup"
        aria-label="Gradients"
        class="mt-3 grid grid-cols-4 gap-x-2 gap-y-3 sm:grid-cols-6 lg:min-h-0 lg:flex-1 lg:grid-cols-3 lg:content-start lg:gap-x-3 lg:overflow-y-auto lg:p-1 lg:pr-2"
        @keydown="onSwatchKey"
      >
        <button
          v-for="gradient in filtered"
          :key="gradient.id"
          type="button"
          role="radio"
          :aria-checked="gradient.id === selected.id"
          :tabindex="gradient.id === tabStopId ? 0 : -1"
          :data-id="gradient.id"
          class="group flex flex-col items-stretch rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content"
          @click="select(gradient)"
        >
          <span
            class="relative block h-16 rounded-xl shadow-md ring-1 ring-black/10 transition-transform duration-100 group-hover:scale-[1.04] motion-reduce:transition-none lg:h-20"
            :class="gradient.id === selected.id ? 'outline outline-[3px] outline-offset-2 outline-base-content' : ''"
            :style="{ backgroundImage: gradientCss(gradient.colors, 'to bottom right') }"
          >
            <span
              v-if="gradient.id === selected.id"
              class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-black shadow"
              aria-hidden="true"
            >
              <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10" /></svg>
            </span>
          </span>
          <span
            class="mt-1 block truncate text-xs"
            :class="gradient.id === selected.id ? 'font-bold' : 'text-base-content/80'"
            >{{ gradient.name }}</span
          >
        </button>
      </div>

      <div v-else class="mt-3 rounded-box bg-base-200 p-5 text-center">
        <p>No gradients match “{{ query }}”.</p>
        <p class="mt-1 text-sm text-base-content/80">Try a colour such as “blue”, “warm” or “dark”.</p>
        <button type="button" class="btn btn-sm mt-3 h-11 normal-case" @click="clearSearch">
          Clear search
        </button>
      </div>
    </section>

    <!-- Step 2: preview, direction, copy. First on small screens, where the preview stays in view. -->
    <section
      class="contents lg:flex lg:min-h-0 lg:flex-col lg:gap-3"
      aria-labelledby="preview-heading"
    >
      <h2 id="preview-heading" class="sr-only">Preview and code</h2>

      <div class="sticky top-0 z-10 -order-2 -mx-3 bg-base-100 px-3 pb-1 pt-2 sm:-mx-4 sm:px-4 lg:static lg:order-none lg:mx-0 lg:flex lg:min-h-[10rem] lg:flex-1 lg:p-0">
        <div
          class="relative h-28 w-full rounded-box shadow-inner ring-1 ring-black/10 sm:h-40 lg:h-auto"
          :style="{ backgroundImage: css, backgroundColor: selected.colors[0] }"
          role="img"
          :aria-label="`${selected.name} gradient, ${direction.label.toLowerCase()}`"
        >
          <p class="absolute bottom-2 left-2 rounded-full bg-base-100 px-3 py-1 text-sm font-semibold text-base-content shadow">
            {{ selected.name }}
            <span class="font-normal text-base-content/80">· {{ direction.label }}</span>
          </p>
          <button
            type="button"
            class="btn btn-primary absolute bottom-2 right-2 h-11 min-h-0 min-w-[6.5rem] normal-case shadow lg:hidden"
            @click="copyCode"
          >
            {{ copyLabel }}
          </button>
        </div>
      </div>

      <div class="-order-1 flex flex-wrap gap-x-5 gap-y-4 rounded-box bg-base-200 p-3 sm:p-4 lg:order-none">
        <div>
          <p id="direction-label" class="text-sm font-semibold">Direction</p>
          <div
            role="radiogroup"
            aria-labelledby="direction-label"
            class="mt-2 grid w-max grid-cols-3 gap-1"
            @keydown="onDirectionKey"
          >
            <button
              v-for="option in directions"
              :key="option.slug"
              type="button"
              role="radio"
              :aria-checked="option.slug === direction.slug"
              :aria-label="option.label"
              :title="option.label"
              :tabindex="option.slug === direction.slug ? 0 : -1"
              :data-slug="option.slug"
              class="btn btn-square h-11 min-h-0 w-11"
              :class="option.slug === direction.slug ? 'btn-neutral' : 'bg-base-100'"
              @click="direction = option"
            >
              <svg v-if="option.value === 'radial'" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" fill="currentColor" /></svg>
              <svg v-else class="h-5 w-5" :style="{ transform: `rotate(${option.rotate}deg)` }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
            </button>
          </div>
        </div>

        <div class="min-w-0 flex-1 xl:flex-none">
          <p class="text-sm font-semibold">Colours</p>
          <div class="mt-2 flex flex-wrap gap-2">
            <button
              v-for="color in selected.colors"
              :key="color"
              type="button"
              class="btn h-11 min-h-0 gap-2 bg-base-100 px-3 font-mono text-sm font-normal normal-case"
              :aria-label="`Copy colour ${color}`"
              @click="copy(color, color)"
            >
              <span class="h-4 w-4 rounded-full ring-1 ring-black/20" :style="{ backgroundColor: color }" aria-hidden="true"></span>
              {{ color }}
            </button>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" class="btn h-11 min-h-0 bg-base-100 normal-case" @click="copy(shareUrl, 'link')">
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>
              Copy link
            </button>
            <button type="button" class="btn h-11 min-h-0 bg-base-100 normal-case" @click="random">
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" /></svg>
              Random
            </button>
          </div>
        </div>

        <div class="min-w-0 basis-full xl:basis-0 xl:flex-1">
          <div class="flex items-center justify-between gap-2">
            <div role="radiogroup" aria-label="Code format" class="join">
              <button
                v-for="option in formats"
                :key="option.value"
                type="button"
                role="radio"
                :aria-checked="format === option.value"
                class="btn join-item h-11 min-h-0 normal-case"
                :class="format === option.value ? 'btn-neutral' : 'bg-base-100'"
                @click="format = option.value"
              >
                {{ option.label }}
              </button>
            </div>
            <button type="button" class="btn btn-primary hidden h-11 min-h-0 min-w-[7.5rem] normal-case lg:inline-flex" @click="copyCode">
              <svg v-if="copied === 'code'" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
              <svg v-else class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
              {{ copyLabel }}
            </button>
          </div>
          <pre
            class="mt-2 max-w-full select-all whitespace-pre-wrap break-all rounded-lg bg-neutral p-3 text-sm text-neutral-content"
            tabindex="0"
            :aria-label="format === 'css' ? 'CSS code' : 'Tailwind class'"
          ><code>{{ code }}</code></pre>
        </div>
      </div>
    </section>

    <div class="toast toast-center toast-top pointer-events-none z-50" role="status" aria-live="polite">
      <div v-if="toast" class="alert border-0 bg-neutral text-neutral-content shadow-lg" :class="{ 'bg-error text-error-content': toast.failed }">
        <span>{{ toast.text }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { directions, gradientCss, gradients } from '@/data/gradients'
import type { Gradient } from '@/data/gradients'

type Format = 'css' | 'tailwind'
const formats: { value: Format; label: string }[] = [
  { value: 'css', label: 'CSS' },
  { value: 'tailwind', label: 'Tailwind' }
]

const route = useRoute()
const router = useRouter()
const one = (v: unknown) => String(Array.isArray(v) ? v[0] : v ?? '')

// State starts from the URL, so a copied link opens the same gradient.
const selected = ref<Gradient>(gradients.find((g) => g.slug === one(route.query.g)) ?? gradients[0])
const direction = ref(
  directions.find((d) => d.slug === one(route.query.d)) ?? directions.find((d) => d.slug === 'to-right')!
)
const format = ref<Format>(one(route.query.f) === 'tailwind' ? 'tailwind' : 'css')
const query = ref('')

const filtered = computed(() => {
  const words = query.value.toLowerCase().replace(/#/g, '').split(/\s+/).filter(Boolean)
  if (!words.length) return gradients
  return gradients.filter((g) => {
    const haystack = `${g.name} ${g.tags} ${g.colors.join(' ')}`.toLowerCase()
    return words.every((w) => haystack.includes(w))
  })
})

// The one swatch reachable with Tab; arrow keys move between the rest.
const tabStopId = computed(() =>
  filtered.value.some((g) => g.id === selected.value.id) ? selected.value.id : filtered.value[0]?.id
)

const css = computed(() => gradientCss(selected.value.colors, direction.value.value))
const code = computed(() =>
  format.value === 'css'
    ? `background-color: ${selected.value.colors[0]};\nbackground-image: ${css.value};`
    : `bg-[${css.value.replace(/,\s+/g, ',').replace(/\s+/g, '_')}]`
)

const urlQuery = computed(() => ({
  g: selected.value.slug,
  d: direction.value.slug,
  ...(format.value === 'tailwind' ? { f: 'tailwind' } : {})
}))
const shareUrl = computed(
  () => window.location.origin + router.resolve({ name: 'gradients', query: urlQuery.value }).href
)
watch(urlQuery, (q) => router.replace({ query: q }))

function select(gradient: Gradient) {
  selected.value = gradient
}

function random() {
  const others = gradients.filter((g) => g.id !== selected.value.id)
  selected.value = others[Math.floor(Math.random() * others.length)]
  query.value = ''
  nextTick(revealSelected)
}

// Only the wide layout has its own scrolling list; on small screens this would move the whole page.
function revealSelected() {
  if (window.matchMedia('(min-width: 1024px)').matches)
    swatchButton(selected.value.id)?.scrollIntoView({ block: 'nearest' })
}

// Clipboard and feedback
const toast = ref<{ text: string; failed?: boolean } | null>(null)
const copied = ref('')
let toastTimer = 0

async function copy(text: string, what: string) {
  let ok = true
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const el = document.createElement('textarea')
    el.value = text
    el.setAttribute('readonly', '')
    el.style.position = 'fixed'
    el.style.opacity = '0'
    document.body.appendChild(el)
    el.select()
    ok = document.execCommand('copy')
    document.body.removeChild(el)
  }
  copied.value = ok && text === code.value ? 'code' : ''
  toast.value = ok
    ? { text: `Copied ${what} to the clipboard` }
    : { text: 'Could not copy. Select the text and copy it yourself.', failed: true }
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toast.value = null
    copied.value = ''
  }, 2500)
}
watch(code, () => (copied.value = ''))

const copyLabel = computed(() =>
  copied.value === 'code' ? 'Copied' : format.value === 'css' ? 'Copy CSS' : 'Copy class'
)
const copyCode = () => copy(code.value, format.value === 'css' ? 'CSS' : 'Tailwind class')

// Keyboard
const searchInput = ref<HTMLInputElement | null>(null)
const swatchGrid = ref<HTMLElement | null>(null)

function swatchButton(id: number) {
  return swatchGrid.value?.querySelector<HTMLElement>(`[data-id="${id}"]`) ?? null
}

function clearSearch() {
  query.value = ''
  searchInput.value?.focus()
}

/** Next index in a grid of `count` items and `cols` columns for an arrow, Home or End key; -1 for other keys. */
function gridMove(key: string, index: number, count: number, cols: number) {
  switch (key) {
    case 'ArrowRight':
      return Math.min(index + 1, count - 1)
    case 'ArrowLeft':
      return Math.max(index - 1, 0)
    case 'ArrowDown':
      return index + cols < count ? index + cols : index
    case 'ArrowUp':
      return index - cols >= 0 ? index - cols : index
    case 'Home':
      return 0
    case 'End':
      return count - 1
    default:
      return -1
  }
}

function onSwatchKey(event: KeyboardEvent) {
  const buttons = Array.from(swatchGrid.value?.querySelectorAll<HTMLElement>('[role=radio]') ?? [])
  const index = buttons.indexOf(event.target as HTMLElement)
  if (index < 0) return
  const cols = buttons.filter((b) => b.offsetTop === buttons[0].offsetTop).length
  const next = gridMove(event.key, index, buttons.length, cols)
  if (next < 0) return
  event.preventDefault()
  select(filtered.value[next])
  nextTick(() => {
    const el = swatchButton(filtered.value[next].id)
    el?.focus()
    el?.scrollIntoView({ block: 'nearest' })
  })
}

function onDirectionKey(event: KeyboardEvent) {
  const index = directions.findIndex((d) => d.slug === direction.value.slug)
  const next = gridMove(event.key, index, directions.length, 3)
  if (next < 0) return
  event.preventDefault()
  direction.value = directions[next]
  const group = event.currentTarget as HTMLElement
  nextTick(() => group.querySelector<HTMLElement>(`[data-slug="${directions[next].slug}"]`)?.focus())
}

function onWindowKey(event: KeyboardEvent) {
  const target = event.target as HTMLElement
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable) return
  event.preventDefault()
  searchInput.value?.focus()
}

onMounted(() => {
  window.addEventListener('keydown', onWindowKey)
  revealSelected()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onWindowKey)
  window.clearTimeout(toastTimer)
})
</script>

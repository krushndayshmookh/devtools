<template>
  <div class="home container mx-auto p-4 sm:p-8">
    <h1 class="text-2xl sm:text-3xl font-bold">Small tools for front-end work</h1>
    <p class="mt-2 text-base-content/80">Pick a tool. Everything runs in your browser.</p>

    <ul class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <li v-for="app in apps" :key="app.label">
        <component
          :is="app.externalURL ? 'a' : 'router-link'"
          v-bind="
            app.externalURL
              ? { href: app.externalURL, target: '_blank', rel: 'noopener noreferrer' }
              : { to: app.link }
          "
          class="card h-full overflow-hidden bg-base-200 shadow-sm transition-colors hover:bg-base-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-content"
        >
          <div class="h-20" :style="{ backgroundImage: app.art }" aria-hidden="true"></div>
          <div class="card-body p-5">
            <h2 class="card-title">
              {{ app.label }}
              <span v-if="app.externalURL" class="badge badge-outline font-normal">
                External site
                <svg class="ml-1 h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </h2>
            <p>{{ app.description }}</p>
            <p v-if="app.externalURL" class="text-sm text-base-content/70">
              {{ app.host }}, opens in a new tab
            </p>
          </div>
        </component>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const apps = [
  {
    link: '/gradients',
    label: 'Gradients',
    description: '33 two- and three-colour gradients. Pick one, set the direction, copy it as CSS or a Tailwind class.',
    art: 'linear-gradient(to right, #4e54c8, #8f94fb 33%, #ff5f6d 33%, #ffc371 66%, #02aab0 66%, #00cdac)',
    externalURL: '',
    host: ''
  },
  {
    link: '',
    label: 'SVG Icons',
    description: 'A free set of line icons with copy-ready SVG markup, made by Sparkk.',
    art: 'linear-gradient(to right, #2c3e50, #3498db)',
    externalURL: 'https://svgicons.sparkk.fr/',
    host: 'svgicons.sparkk.fr'
  }
]
</script>

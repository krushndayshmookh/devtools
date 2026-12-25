<template>
  <a
    href="#main"
    class="btn btn-sm sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50"
  >
    Skip to content
  </a>
  <header>
    <nav class="navbar min-h-16 bg-base-200 px-2 sm:px-4" aria-label="Main">
      <div class="flex-1 min-w-0">
        <router-link to="/" class="btn btn-ghost normal-case text-lg sm:text-xl px-2 sm:px-4">
          Krushn's Devtools
        </router-link>
      </div>
      <ul class="flex flex-none gap-1">
        <li v-for="item in nav" :key="item.to">
          <router-link
            :to="item.to"
            class="btn btn-ghost btn-sm h-11 normal-case font-medium px-3"
            active-class="btn-active"
          >
            {{ item.label }}
          </router-link>
        </li>
      </ul>
    </nav>
  </header>

  <main id="main" tabindex="-1" class="outline-none">
    <router-view />
  </main>
</template>

<script setup lang="ts">
const nav = [
  { to: '/gradients', label: 'Gradients' },
  { to: '/about', label: 'About' }
]
</script>

<template>
  <div class="container mx-auto max-w-xl p-6 sm:p-8 text-center">
    <h1 class="text-3xl font-bold mt-8">Page not found</h1>
    <p class="mt-4 text-lg">
      There is no page at <code class="break-all">{{ $route.path }}</code
      >.
    </p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <router-link to="/" class="btn btn-primary normal-case">See all tools</router-link>
      <router-link to="/gradients" class="btn normal-case">Open Gradients</router-link>
    </div>
  </div>
</template>

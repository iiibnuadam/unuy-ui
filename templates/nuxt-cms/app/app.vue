<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <UiConfirmDialogProvider />
  <UiLoaderProvider />
  <ClientOnly>
    <UiToaster rich-colors position="top-right" />
  </ClientOnly>
</template>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <UiConfirmDialogProvider />
  <ClientOnly>
    <UiToaster rich-colors position="top-right" />
  </ClientOnly>
</template>

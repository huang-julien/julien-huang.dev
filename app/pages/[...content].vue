<template>
    <div class="my-auto h-full">
        <div>
        <NuxtIsland name="ServerContentRenderer" :props="{ fullPath: route.fullPath }" @error="onIslandError" />
        </div>
    </div>
</template>

<script setup lang="ts">
const route = useRoute()

function onIslandError(error: unknown) {
    const { statusCode = 500 } = (error ?? {}) as { statusCode?: number }
    showError({
        statusCode,
        message: statusCode === 404 ? 'Page not found' : 'Something went wrong',
    })
}
</script>

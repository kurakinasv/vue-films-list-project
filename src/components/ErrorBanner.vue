<script setup lang="ts">
defineProps<{
  message: string;
}>();

const emit = defineEmits<{
  retry: [];
}>();
</script>

<template>
  <q-banner class="bg-negative text-white" rounded>
    {{ message }}
    <template #action>
      <q-btn flat color="white" label="Повторить" @click="emit('retry')" />
    </template>
  </q-banner>
</template>

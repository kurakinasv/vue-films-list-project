<script setup lang="ts">
defineProps<{
  label: string;
  value: string | number;
}>();
</script>

<template>
  <q-card>
    <q-card-section>
      <div class="text-grey-7">{{ label }}</div>
      <div class="text-h4">{{ value }}</div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { useStudentStore } from '../stores/StudentStore.js'
import { storeToRefs } from 'pinia'

const store = useStudentStore()
const { pluralStudentMessage } = storeToRefs(store)
</script>

<template>
  <h5 class="text-muted mb-3">{{ pluralStudentMessage }}</h5>
</template>

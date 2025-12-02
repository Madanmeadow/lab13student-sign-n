<script setup>
import { useStudentStore } from '../stores/StudentStore.js'
import { storeToRefs } from 'pinia'

const store = useStudentStore()
const { newStudentName, newStarID, formErrors } = storeToRefs(store)
</script>

<template>
  <div class="card p-4 mb-4">
    <h4 class="mb-3">Add New Student</h4>

    <input class="form-control mb-3" placeholder="Name" v-model="newStudentName" />
    <input class="form-control mb-3" placeholder="Star ID" v-model="newStarID" />

    <button class="btn btn-primary w-100 mb-2" @click="store.addStudent()">Add Student</button>

    <div v-if="formErrors.length" class="mt-2">
      <div v-for="err in formErrors" class="alert alert-danger">{{ err }}</div>
    </div>
  </div>
</template>

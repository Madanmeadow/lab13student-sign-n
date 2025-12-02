<script setup>
import NewStudentForm from './components/NewStudentForm.vue'
import StudentTable from './components/StudentTable.vue'
import StudentMessage from './components/StudentMessage.vue'
</script>

<template>
  <div class="container p-4">

    <h1 class="app-title">Student Sign-In (Pinia Version)</h1>

    <NewStudentForm />
    <StudentMessage />
    <StudentTable />

  </div>
</template>
<script setup>
import StudentRow from './StudentRow.vue'
import StudentMessage from './StudentMessage.vue'
import { useStudentStore } from '../stores/StudentStore.js'
import { storeToRefs } from 'pinia'

const store = useStudentStore()
const { sortedStudents } = storeToRefs(store)

function deleteStudent(student) {
  store.deleteStudent(student)
}

function arrivedOrLeft(student) {
  // Optional: could show a toast/alert in future
}
</script>

<template>
  <div class="card p-3 mt-3">
    <h4 class="card-title">Student List</h4>

    <table class="table mt-3">
      <thead>
        <tr>
          <th>Name</th>
          <th>Star ID</th>
          <th>Present?</th>
          <th>Delete?</th>
        </tr>
      </thead>

      <tbody>
        <StudentRow
          v-for="student in sortedStudents"
          :key="student.starID"
          :student="student"
          @delete-student="deleteStudent"
          @arrived-or-left="arrivedOrLeft"
        />
      </tbody>
    </table>
  </div>
</template>

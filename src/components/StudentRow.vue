<script setup>
import { ref } from 'vue'

const props = defineProps({ student: Object })
const emit = defineEmits(['arrived-or-left', 'delete-student'])

const isStudentPresent = ref(props.student.present)

function notifyArrivedOrLeft() {
  props.student.present = isStudentPresent.value
  emit('arrived-or-left', props.student)
}
</script>

<template>
  <tr :class="{ present: student.present, absent: !student.present }">

    <td>{{ student.name }}</td>
    <td>{{ student.starID }}</td>

    <td>
      <input type="checkbox"
             v-model="isStudentPresent"
             @change="notifyArrivedOrLeft" />

      <span v-if="student.present" class="text-success fw-bold">Here!</span>
      <span v-else class="text-danger fw-bold">Not here</span>
    </td>

    <td>
      <button class="btn btn-danger btn-sm" @click="$emit('delete-student', student)">
        🗑 Delete
      </button>
    </td>

  </tr>
</template>

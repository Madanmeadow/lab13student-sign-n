import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useStudentStore = defineStore('studentStore', () => {

  const studentList = ref([])

  const newStudentName = ref("")
  const newStarID = ref("")
  const formErrors = ref([])

  // add student
  function addStudent() {
    formErrors.value = []

    if (newStudentName.value.trim() === "") {
      formErrors.value.push("Name is required.")
    }

    if (newStarID.value.trim() === "") {
      formErrors.value.push("Star ID is required.")
    }

    if (formErrors.value.length > 0) return

    studentList.value.push({
      name: newStudentName.value,
      starID: newStarID.value,
      present: false
    })

    newStudentName.value = ""
    newStarID.value = ""
  }

  // delete student
  function deleteStudent(student) {
    studentList.value = studentList.value.filter(s => s !== student)
  }

  // computed sorted list
  const sortedStudents = computed(() =>
    studentList.value.toSorted((a, b) => a.name.localeCompare(b.name))
  )

  // count message
  const pluralStudentMessage = computed(() => {
    const count = studentList.value.length
    if (count === 0) return "There are no students in class."
    if (count === 1) return "There is 1 student in class."
    return `There are ${count} students in class.`
  })

  return {
    studentList,
    newStudentName,
    newStarID,
    formErrors,
    sortedStudents,
    pluralStudentMessage,
    addStudent,
    deleteStudent
  }
})

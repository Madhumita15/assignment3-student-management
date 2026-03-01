
import * as yup from 'yup'

export const studentSchema = yup.object({
    name: yup.string().required("name is required"),
    age: yup.string().required("age is required"),
    department: yup.string().required("department is required"),
    marks: yup.string().required("marks is required")
})
export type StudentFormType = yup.InferType<typeof studentSchema>;
import type { Dispatch, SetStateAction } from "react";
import type { StudentInterface } from "../interface/student.interface";
import type { StudentFormType } from "../../services/validations/student.validation";

export type AddStudentDialogue = {
     open: boolean
    setOpen: Dispatch<SetStateAction<boolean>>
    onSave: (data: StudentFormType) => void
    isEdit: string | null
    editData: StudentInterface | null
    setIsEdit: Dispatch<SetStateAction<string | null>>
    setEditData: React.Dispatch<React.SetStateAction<StudentInterface | null>>

}

export type StudentTableType = {
    handleDelete: (id: string) => Promise<void>
    handleEdit: (id: string, rowData: StudentInterface) => void
    studentList: StudentInterface[]
}

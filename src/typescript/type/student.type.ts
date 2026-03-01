import type { Dispatch, SetStateAction } from "react";
import type { StudentInterface } from "../interface/student.interface";

export type AddStudentDialogue = {
     open: boolean
    setOpen: Dispatch<SetStateAction<boolean>>
    onSave: (data: StudentInterface) => void
    isEdit: string | null
    editData: StudentInterface | null
    setIsEdit: Dispatch<SetStateAction<string | null>>
    setEditData: React.Dispatch<React.SetStateAction<StudentInterface | null>>

}

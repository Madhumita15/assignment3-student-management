import { yupResolver } from "@hookform/resolvers/yup";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import type React from "react";
import { useForm } from "react-hook-form";
import { studentSchema, type StudentFormType } from "../services/validations/student.validation";
import type { AddStudentDialogue } from "../typescript/type/student.type";
import { useEffect } from "react";

const StudentDialogue: React.FC<AddStudentDialogue> = ({
  open,
  setOpen,
  onSave,
  isEdit,
  editData,
  setIsEdit,
  setEditData
}) => {
  const handleClose = () => {
    setOpen(false);
    setIsEdit(null)
    setEditData(null)
    reset({
      name: "",
      age: "",
      department: "",
      marks: "",
    });
  };

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<StudentFormType>({
    resolver: yupResolver(studentSchema),
    defaultValues: {
      name: "",
      age: "",
      department: "",
      marks: "",
    },
  });

  useEffect(() => {
    if (isEdit) {
      reset({
        name: editData?.name,
        age: editData?.age,
        department: editData?.department,
        marks: editData?.marks,
      });
    } else {
      reset({
        name: "",
        age: "",
        department: "",
        marks: "",
      });
    }
  }, [reset, editData, isEdit]);

  const onSubmit = async (data: StudentFormType) => {
    onSave(data as any);
    reset();
    setOpen(false);
  };
  return (
    <>
      <Dialog open={open} onClose={handleClose} >
        <DialogTitle sx={{ textAlign: "center" }}>
          Add Student Details
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              alignItems: "center",
            }}
          >
            <TextField
              sx={{ width: "300px" }}
              placeholder="Enter your name"
              label="name"
              {...register("name")}
              helperText={errors.name?.message}
              error={!!errors.name}
            />
            <TextField
              sx={{ width: "300px" }}
              placeholder="Enter your age"
              label="age"
              {...register("age")}
              helperText={errors.age?.message}
              error={!!errors.age}
            />
            <TextField
              sx={{ width: "300px" }}
              placeholder="Enter your department"
              label="department"
              {...register("department")}
              helperText={errors.department?.message}
              error={!!errors.department}
            />
            <TextField
              sx={{ width: "300px" }}
              placeholder="Enter your marks"
              label="marks"
              {...register("marks")}
              helperText={errors.marks?.message}
              error={!!errors.marks}
            />

            <Button
              variant="contained"
              type="submit"
              sx={{ textAlign: "center", width: "100px" }}
            >
              {isEdit ? "Edit" : "Add" }
            </Button>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
};

export default StudentDialogue;

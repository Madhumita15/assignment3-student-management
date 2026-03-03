import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import StudentDialogue from "../components/StudentDialogue";
import type { StudentInterface } from "../typescript/interface/student.interface";
import { toast } from "sonner";
import { account, ID, tablesDB } from "../lib/appwrite.config";
import type { StudentFormType } from "../services/validations/student.validation";
import StudentTable from "../components/StudentTable";

const Student = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [studentList, setStudentList] = useState<StudentInterface[]>([]);
  const [isEdit, setIsEdit] = useState<string | null>(null);
  const [editData, setEditData] = useState<StudentInterface | null>(null);
  const handleClickOpen = () => {
    setOpen(true);
  };

  useEffect(() => {
    const fetchData = async () => {
      const listData = await tablesDB.listRows<StudentInterface>({
        databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
        tableId: "student_details",
      });
      console.log(listData.rows);
      setStudentList(listData.rows);
    };
    fetchData();
  }, []);

  const handleSubmitData = async (data: StudentFormType) => {
    // console.log("submited data")
    console.log(data);
    try {
      const userDetails = await account.get();
      const userId = userDetails.$id;

      if (isEdit) {
        await tablesDB.updateRow({
          databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
          tableId: "student_details",
          rowId: isEdit,
          data: {
            name: data.name,
            age: data.age,
            department: data.department,
            marks: data.marks,
          },
        });
        toast.success("Student update Successfully!!");
        setOpen(false);
      } else {
        await tablesDB.createRow({
          databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
          tableId: "student_details",
          rowId: ID.unique(),
          data: {
            name: data.name,
            age: data.age,
            department: data.department,
            marks: data.marks,
            userId: userId,
          },
        });
        toast.success("Student Added successfully!!");
      }

      const updatedList = await tablesDB.listRows<StudentInterface>({
        databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
        tableId: "student_details",
      });
      setStudentList(updatedList.rows);
    } catch (error: unknown) {
      console.log(error);
      if (error instanceof Error) {
        toast.error(error?.message);
      }
    }
  };

  const handleEdit = (id: string, rowData: StudentInterface) => {
    handleClickOpen();
    setIsEdit(id);
    setEditData(rowData);
  };

  const handleDelete = async (id: string) => {
    try {
      await tablesDB.deleteRow({
        databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
        tableId: "student_details",
        rowId: id,
      });
      const response = await tablesDB.listRows<StudentInterface>({
        databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
        tableId: "student_details",
      });
      setStudentList(response.rows);
      toast.success("Student Deleted Successfully!!");
    } catch (error: unknown) {
      console.log(error);
      if (error instanceof Error) {
        toast.error(error?.message);
      }
    }
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          padding: "20px",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            All Students
          </Typography>
        </Box>
        <Box>
          <Button variant="contained" onClick={handleClickOpen}>
            Add Students
          </Button>
          <StudentDialogue
            open={open}
            setOpen={setOpen}
            onSave={handleSubmitData}
            isEdit={isEdit}
            editData={editData}
            setIsEdit={setIsEdit}
            setEditData={setEditData}
          />
        </Box>
      </Box>
      <StudentTable
        studentList={studentList}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </>
  );
};

export default Student;

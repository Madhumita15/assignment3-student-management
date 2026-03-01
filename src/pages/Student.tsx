import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Paper from "@mui/material/Paper";
import StudentDialogue from "../components/StudentDialogue";
import type { StudentInterface } from "../typescript/interface/student.interface";
import { toast } from "sonner";
import { account, ID, tablesDB } from "../lib/appwrite.config";
import TableBody from "@mui/material/TableBody";
import type { StudentFormType } from "../services/validations/student.validation";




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
      setStudentList(listData.rows);
    };
    fetchData();
  }, []);

  const handleSubmitData = async (data: StudentFormType) => {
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
            marks: data.marks
           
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
    } catch (error:unknown) {
      console.log(error);
      if(error instanceof Error){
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
      toast.success("Student Deleted Successfully!!")
    
        
    } catch (error: unknown) {
        console.log(error)
        if(error instanceof Error){
          toast.error(error?.message)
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
          <Typography variant="h6" sx={{fontWeight: 'bold'}}>All Students</Typography>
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
      <TableContainer component={Paper} sx={{boxShadow: '5px 5px 5px 5px #d5dbe8'}}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell align="right" sx={{fontWeight: 'bold', fontSize: '18px'}}>Name</TableCell>
              <TableCell align="right" sx={{fontWeight: 'bold', fontSize: '18px'}}>Age</TableCell>
              <TableCell align="right" sx={{fontWeight: 'bold', fontSize: '18px'}}>Department</TableCell>
              <TableCell align="right" sx={{fontWeight: 'bold', fontSize: '18px'}}>Marks</TableCell>
              <TableCell align="right" sx={{fontWeight: 'bold', fontSize: '18px'}}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {studentList.map((row: StudentInterface) => (
              <TableRow
                key={row.$id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell align="right">{row.name}</TableCell>
                <TableCell align="right">{row.age}</TableCell>
                <TableCell align="right">{row.department}</TableCell>
                <TableCell align="right">{row.marks}</TableCell>
                <TableCell align="right">
                  <Button
                    variant="contained"
                    sx={{ backgroundColor: "#d5d50e" }}
                    onClick={() => handleEdit(row.$id, row)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="contained"
                    sx={{ backgroundColor: "#dd3a2b", marginLeft: "20px" }}
                    onClick={() => handleDelete(row.$id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default Student;

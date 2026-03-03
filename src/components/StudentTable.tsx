import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Paper from "@mui/material/Paper";
import type { StudentInterface } from "../typescript/interface/student.interface";
import Button from "@mui/material/Button";
import type { StudentTableType } from "../typescript/type/student.type";




const StudentTable:React.FC<StudentTableType> = ({handleDelete, handleEdit, studentList}) => {
  return (
    <>

    <TableContainer
        component={Paper}
        sx={{ boxShadow: "5px 5px 5px 5px #d5dbe8" }}
      >
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Name
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Age
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Department
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Marks
              </TableCell>
              <TableCell
                align="right"
                sx={{ fontWeight: "bold", fontSize: "18px" }}
              >
                Action
              </TableCell>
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
  )
}

export default StudentTable
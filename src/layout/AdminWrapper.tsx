import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

const AdminWrapper = () => {
  return (
    <>
      <Container maxWidth="xl">
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Box sx={{ width: "100%" }}>
            <Navbar />
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "10px",
              borderRadius: "20px",
            }}
          >
            <Box
              sx={{
                width: "20%",
                backgroundColor: "#434142",
                height: "100vh",
                padding: "10px",
                color: 'white'
              }}
            >
              <Sidebar />
            </Box>
            <Box
              sx={{
                width: "80%",
                height: "100vh",
                padding: "10px",
                backgroundColor: '#f5f3f3'
               
              }}
            >
              <Outlet />
            </Box>
          </Box>
        </Box>
      </Container>
      
    </>
  );
};

export default AdminWrapper;

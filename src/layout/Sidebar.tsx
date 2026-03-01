import List from "@mui/material/List"
import ListItem from "@mui/material/ListItem"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import { NavLink } from "react-router-dom"
import {LayoutDashboard, UserCheck} from 'lucide-react'


const Sidebar = () => {
  return (
    <>
    <nav aria-label="main mailbox folders">
        <List sx={{ gap: "15px" }}>
          <ListItem disablePadding>
            <ListItemButton
              component={NavLink}
              to="/admin/dashboard"
              // sx={{
              //   textDecoration: "none",
              //   borderRadius: "10px",

              //   "&.active": {
              //     backgroundColor: "#f0c6de",
              //   },
              //   "&:not(.active)": {
              //     backgroundColor: "transparent",
              //   },
              // }}
            >
              <ListItemIcon>
                <LayoutDashboard style={{color: 'white'}} />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              component={NavLink}
              to="/admin/student"
              // sx={{
              //   textDecoration: "none",
              //   borderRadius: "10px",

              //   "&.active": {
              //     backgroundColor: "#f0c6de",
              //   },
              //   "&:not(.active)": {
              //     backgroundColor: "transparent",
              //   },
              // }}
            >
              <ListItemIcon>
                <UserCheck color="white" />
              </ListItemIcon>
              <ListItemText primary="Student List" />
            </ListItemButton>
          </ListItem>
          </List>
          </nav>
    </>
  )
}

export default Sidebar
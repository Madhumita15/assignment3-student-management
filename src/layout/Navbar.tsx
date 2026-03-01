import Box from "@mui/material/Box"
import Button from "@mui/material/Button"


const Navbar = () => {
  return (
    <>
    <Box sx={{padding: '5px', position: 'relative', marginBottom: '40px'}}>
        <Button sx={{color: 'white', backgroundColor: '#e85454', position: 'absolute', right: '0px'}} variant='contained'>Logout</Button>
    </Box>
    
    </>
  )
}

export default Navbar
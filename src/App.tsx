
import { RouterProvider } from 'react-router-dom'
import './App.css'
import routes from './routes/Routes'
import { Toaster } from 'sonner'

function App() {


  return (
    <>
    <Toaster richColors position='top-right' closeButton />
    <RouterProvider router={routes} />
      
       
    </>
  )
}

export default App

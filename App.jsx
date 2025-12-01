import { Route,Routes } from 'react-router-dom'
import './App.css'
import AddMovie from './pages/AddMovie'
import ListMovie from './pages/ListMovie'
import EditMovie from './pages/EditMovie'

function App() {


  return (
    <>
    <Routes>
    <Route path="/" element={<AddMovie/>}/>
    <Route path="/list" element={<ListMovie/>}/>
    <Route path="/edit/:id" element={<EditMovie/>}/>
    </Routes>
      
    </>
  )
}

export default App

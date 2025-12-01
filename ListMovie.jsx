import React from 'react'
import { useEffect,useState } from 'react'
import{useNavigate} from 'react-router-dom'
import axios from 'axios'
function ListMovie() {
    const [detailsList,setList] = useState([])
    const navigate = useNavigate()
    useEffect(()=>{
        axios.get("http://localhost:3001/movies/list").then((res)=>setList(res.data))
    },[])

    const deleteHandler= async(id)=>{
        await axios.delete(`http://localhost:3001/movies/delete/${id}`)
        setList(detailsList.filter(m=>m._id!=id))
    }
  return (
    <div>
        <h1>Movie List</h1>
        <table className='table table-bordered' border="1" align="center">
            <thead>
                <tr>
                    <td>Title</td>
                    <td>Hero</td>
                    <td>Director</td>
                    <td>Release Year</td>
                    <td>Delete</td>
                </tr>
            </thead>
            <tbody>
                {detailsList.map((m,i)=>(
                    <tr key={i}>
                        <td>{m.title}</td>
                        <td>{m.hero}</td>
                        <td>{m.director}</td>
                        <td>{m.year}</td>
                        <td>
                            <button className="btn btn-danger" onClick={()=>deleteHandler(m._id)}>Delete</button>
                        </td>
                        <td>
                            <button className='btn btn-primary' onClick={()=>navigate(`/edit/${m._id}`)}>Update</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        <button className='btn btn-success' onClick={()=>navigate("/")}>Add Movie</button>
    </div>
  )
}

export default ListMovie
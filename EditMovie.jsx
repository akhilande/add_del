import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import axios from 'axios'
export default function EditMovie() {
    const [movies,setUpdate] = useState({title:"",hero:"",director:"",year:""})
    const navigate=useNavigate()
    const {id} = useParams()
    useEffect(()=>{
        axios.get(`http://localhost:3001/movies/list`).then((res)=>{
            const item = res.data.find(m=>m._id===id)
            setUpdate(item)
        })
    },[id])

    const changeHandler = (e)=>{
        setUpdate({...movies,[e.target.name]:e.target.value})
    }

    const updateHandler=async(e)=>{
        e.preventDefault()
        await axios.put(`http://localhost:3001/movies/update/${id}`,movies)
        alert("Movie Updated Successfully")
        navigate("/list")

    }
  return (
    <div>
        <h1>Update Movie</h1>
        <form onSubmit={updateHandler}>
            <input name="title" placeholder='title' value={movies.title} onChange={changeHandler} className='form-control mb-2'/>
            <input name="hero" placeholder='hero' value={movies.hero} onChange={changeHandler} className='form-control mb-2'/>
            <input name="director" placeholder='director' value={movies.director} onChange={changeHandler} className='form-control mb-2'/>
            <input name="year" placeholder='year' value={movies.year} onChange={changeHandler} className='form-control mb-2'/>
            <input type="submit" className='btn btn-primary'/>
        </form>

    </div>
  )
}

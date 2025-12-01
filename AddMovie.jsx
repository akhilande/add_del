import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
function AddMovie() {

    const [movies,setMovies] = useState({title:"",hero:"",director:"",year:""})
    const setHandler = (e) =>{
        setMovies({...movies,[e.target.name] : e.target.value})
    }
    const navigate = useNavigate()
    const submitHandler = async(e)=>{
        e.preventDefault()
        await axios.post("http://localhost:3001/movies/add",movies)
        alert("Movie Added")
        setMovies({title:"",hero:"",director:"",year:""})
    }
  return (
    <div>
      <h1>Enter Movie details</h1>
        <form onSubmit={submitHandler}>
            <input name="title" value = {movies.title} placeholder='Title' onChange={setHandler} className='form-control mb-2'/><br/><br/>
            <input name="hero" value = {movies.hero} placeholder='Hero' onChange={setHandler} className='form-control mb-2'/><br/><br/>
            <input name="director" value = {movies.director} placeholder='Director' onChange={setHandler} className='form-control mb-2'/><br/><br/>
            <input name="year" value = {movies.year} placeholder='Year' onChange={setHandler} className='form-control mb-2'/><br/><br/>
            <input type="submit"/>
        </form>
        <button className='btn btn-primary' onClick={()=>navigate("/list")}>Movie List</button>
    </div>
  )
}

export default AddMovie
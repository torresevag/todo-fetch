import React, { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [tarea, setTarea] = useState('')
  const [toDoList, setToDoList] = useState([])
  
 

  const crearLista = () => {
    fetch  ('https://playground.4geeks.com/todo/users/torresevag',  {
      method:'POST',
      headers: {"Content-Type" : "application/json" },
      body: JSON.stringify([])
    })
    .then(()=>fetchTareas())
    .catch(err => console.log('ERROR AL CREAR:' , err))
  };

  const fetchTareas = () => {
    fetch('https://playground.4geeks.com/todo/todos/torresevag')
    .then((response) => response.json())
    .then (data => 
      Array.isArray(data) ? setToDoList(data) : setToDoList([])
  )
  .catch(() => crearLista());
    };

  



useEffect(() => {
  fetchTareas();
},[]);


const añadirTarea = async () =>{
  setToDoList(prev => [...prev, {label: tarea, is_done: false}])
  await fetch('https://playground.4geeks.com/todo/todos/torresevag', {
    method: 'POST',
    headers: {"Content-Type" : "application/json"},
    body: JSON.stringify({
    label: tarea,
    is_done: false
  })
}) 
    
    setTarea('')
}



 

const vaciarLista = () =>{
setToDoList([])

}

  return (

    <>
    <div className="contenido">
      <h1>Todo list + fetch</h1>
       <div>
         {toDoList.map((item, index)=>(
         <div key={index}>
           <h2> ▪️ {item.label} </h2>
         </div>
         ))}
         <textarea  
         placeholder="Añadir tarea..." 
         value={tarea} 
         onChange={(ev) => setTarea(ev.target.value)}
            ></textarea>
         <br/>
         <button onClick={añadirTarea}>Añadir</button>
         <br/>
         <button onClick={vaciarLista}>Vaciar</button>
       </div>
    </div>

    </>
  )
}

export default App

//creo que sale algun error por el usuario, pero no he sabido solucionarlo :(
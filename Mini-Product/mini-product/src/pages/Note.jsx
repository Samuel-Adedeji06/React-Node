import React, { useEffect, useState } from 'react'
import axios from "axios";


let body = {display: "flex", gap: "20%"}

const Note = () => {
    const [noteInput, setnoteInput] = useState("")
    const [noteTitle, setnoteTitle] = useState("")
    const [allNote, setallNote] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5600/")
        .then(res => setallNote(res.data));
    }, []);
    

    const addNote = () => {
        let note = {noteInput, noteTitle}
        setallNote([...allNote, note])
    }

    const deleteNote = (index) => {
        let newAllNote = [...allNote]
        newAllNote.splice(index,1)
        setallNote(newAllNote)
    }


  return (
    <div>
        <div className="col-lg-7 col-10 mx-auto p-lg-4 p-3 rounded-2 shadow mt-4 bg-light">
            <h3 className="text-center text-decoration-underline my-2 pb-2">NOTE APP</h3>
            <hr />
            <div>
                <h6 className="text-center" style={{marginTop: "-10px", paddingBottom: "10px"}}>SEE YOUR NOTE HERE</h6>

                {allNote.length === 0 ? (
                    <h1 className="text-center mt-5 mb-5" style={{fontSize: '120px', color: "grey"}}>+</h1>
                ) :
                allNote.map((notes, index) => (
                <div key={index}>
                    <h3>{index + 1}.{notes.noteTitle}</h3>
                    <h5 style={{paddingBottom: '10px', marginLeft: "20px"}}>{notes.noteInput}</h5>
                    <button onClick={()=>deleteNote(index)} className="btn btn-danger" style={{marginBottom: '20px'}}>Delete</button>
                </div>
                ))}
            </div>
            <hr />
            <div>
            <input type="text" class="form-control my-3" placeholder='Note Title' onChange={(e)=>setnoteTitle(e.target.value)}/>
            <textarea className="form-control" placeholder='Input Your Note' onChange={(e) =>setnoteInput(e.target.value)} rows="3"  id="exampleFormControlTextarea1" ></textarea> <br />
            <button onClick={addNote} className="btn btn-success">Add Note</button>
            </div>
        </div>
    </div>
  )
}

export default Note
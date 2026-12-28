const name = document.getElementById("name");
const marks = document.getElementById("marks");

const addStudents = async()=>{
    try{ 
        const studentName = name.value;
        const studentMarks = marks.value;

        const res  = await fetch("http://localhost:3000/Post",{
            method:"POST",
            headers:{ "Content-Type": "application/json"},
             body: JSON.stringify({
            name:"studentName",
            marks:"studentMarks"
             })
        });
        const data = await res.json();
        console.log(data);
    }
    catch(error){console.log(error)}
}

const students = async() =>{
    try{
        const res = await fetch("http://localhost:3000/Get");
        const data = await res.json();
        console.log(data);
    }
    catch(error){console.log(error)}
}




import React,{useState,useEffect} from "react";
import TimePicker from 'react-time-picker';
function SimpleTodo(){
    const[task,setTask]=useState([])
    const[clear,setClear]=useState('')
    const [editIndex,setEditIndex]=useState(null)
    const [editText,setEditText]=useState('')
    const [clock, setClock] = useState(["00:00"]);

    const handleSave=(e)=>{
        if(e.key==="Enter"&& clear!=='' && clear!==' '){
            const newTask={text:clear,time:clock}
            setTask([...task,newTask])
            setClear('')
            setClock('00:00')
        }
    }
    function editInfo(ind){
        const edidtedTask=task.map((item,index)=>{return(index===ind?{...item,text:editText}:item)})
        setTask(edidtedTask)
        setEditIndex(null)
        setEditText('')
    }
  const [timeCp, setTimeCp] = useState("");

  // ⏱️ Update the time every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");   // 00-23
      const minutes = now.getMinutes().toString().padStart(2, "0");
      

      setTimeCp(`${hours}:${minutes}`); // ✅ full time
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);
    return(
        <div>
            <h1>📋 Enter the tasks here: </h1>
            <input type="Text" style={styles.input} value={clear} onKeyDown={handleSave} onChange={(e)=>{setClear(e.target.value)}}></input>
            <div style={{ padding: '20px' }}>
            <TimePicker value={clock} onChange={setClock} disableClock={true} format="HH:mm"clearIcon={null}/>
            <p>The select time: {clock}</p>
            <p>The  time: {timeCp} </p>
  </div>
            <div style={styles.cardContainer}>
                {task.map((item,index)=>{
                   return(
                    <div key={index} style={styles.card}>
                    <h3>Task: {index+1}</h3>
                    <p>{item.text}</p>
                    <p>{item.time}</p>
                    {item.time==timeCp? (<>{alert(`Time to completed ${item.text}`)}<h3 style={{color:'red'}}>🔔🔔🔔🔔🔔</h3></>):""}
                    <button  onClick={()=>{setTask(task.filter((_, i) => i !== index));}} style={{backgroundColor:'red',borderRadius:'10%'}}>Done ✅</button>
                    {editIndex===index?(
                        <>
                            <input type="text" value={editText} onChange={e=>{setEditText(e.target.value)}}  ></input>
                            <button onClick={()=>editInfo(index)}>Save✅</button>
                        </>
                    ):(
                        <button onClick={()=>{setEditIndex(index);setEditText(item.text)}}>Edit 🖊️</button>
                    )}
                   </div> 
                   )
                })}
            </div>
        </div>
    )
}
const styles={
    input:{
        width:"300px",
        padding:'10px',
        fontSize:'16px',
        borderRadius: "8px",
        border: "1px solid #ccc",
        marginBottom: "20px",
        fontWeight:'strong'
    },
    cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },
    card: {
        background: "#242424",
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "20px",
        width: "220px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "left",
        transition: "0.3s",
  }
}
    
export default SimpleTodo;
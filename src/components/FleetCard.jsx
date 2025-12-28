import React,{memo,useCallback} from "react";
const FleetCard=({item,setFleet})=>{
    const updateDriver=useCallback(()=>{
        const name=prompt("new driver name");
        if(!name?.trim()) return;
        setFleet(prev=>
            prev.map(f => f.id === item.id? {...f,driver:name}:f)
        );
    },[item.id,setFleet]);
    const toggleAvail=useCallback(()=>{
        setFleet (prev=> prev.map(f=>f.id===item.id ? {...f,avail:f.avail==="Available" ? "Unavailable" : "Available"}
        :f)
    );
    },[item.id,setFleet]);
    const deleteFleet=useCallback(()=>{
        if(window.confirm("Delete?")){
            setFleet(prev=>prev.filter(f=>f.id !== item.id));

        }
    },[item.id,setFleet]);
    return(
        <div>
            <p>{item.reg}</p>
            <p>{item.driver}</p>
            <p>{item.avail}</p>
            <button onClick={updateDriver}>Update</button>
            <button onClick={toggleAvail}>Toggle</button>
            <button onClick={deleteFleet}>Delete</button>
        </div>
    );
};
export default memo(FleetCard);
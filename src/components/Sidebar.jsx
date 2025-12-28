import { useState } from "react";
const Sidebar=({setFleet})=>{
    const [data,setData]=useState({
        reg:"",cat:"",driver:"",avail:"Available"
    });
    const handleAdd=()=>{
        if(!data.reg || !data.driver) return alert("fill all");
        setFleet(prev=>[...prev,{...data,id:DataTransfer.now()}]);
        setData({ reg:"",cat:"",driver:"",avail:"Available"});
    };
    return(
        <div>
            <input placeholder="Reg No" value={data.reg} onChange={e=>setData({...data,driver:e.target.value})}/>
            <button onClick={handleAdd}>Add Fleet</button>
        </div>
    );
};
export default Sidebar;
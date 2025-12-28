import Sidebar from "./Sidebar";
import { useState } from "react";
import FleetCard from "./FleetCard";
 const Admin=()=>{
    const [fleet,setFleet]=useState([]);


 return(
    <div style={{display:"flex"}}>
        <Sidebar setFleet={setFleet}/>
        <div>
            {fleet.map(item=>(
                <FleetCard key={item.id} item={item}
                setFleet={setFleet}/>
            ))}
        </div>
    </div>
 );
};
export default Admin;
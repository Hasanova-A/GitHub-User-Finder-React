import { useState } from "react"
import SingleUser from "./SingleUser"


function Users({ sendUsers }) {
   
    return (
        <div className="container">
            <div className="row g-5">
                {

                    sendUsers && sendUsers.length>0 ? (sendUsers.map(item => (
                    <SingleUser key={item.id} 
                    image={item.avatar_url} 
                    name={item.login} 
                    profileUrl={item.html_url}
                    node_id={item.node_id} />
                )))
                    
                 : (
                    <div className="notuser">
                        <h3>Users Not Found</h3>
                    </div>
                 )
                }
               

            </div>
        </div>
    )
}

export default Users
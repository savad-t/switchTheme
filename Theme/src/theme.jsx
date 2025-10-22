import { useState } from "react"
import "./theme.css"


function Dark(){

    const[darkMode,setDark]=useState(true)

    function Change(){
        setDark(!darkMode)
    }

    return(
        <div className={darkMode? "light" : "dark"}>
            <button onClick={Change}>Switch</button>
        </div>
    )
}
export default Dark
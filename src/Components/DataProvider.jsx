import { useState } from "react"
import { DataAPI } from "./ContextApi"

const DataProvider = ({children}) => {
    const [RealData, setRealData] = useState(() => {
        const save = localStorage.getItem("DataSetUp")
        return save ? JSON.parse(save) : []
    })
    console.log(RealData)
    console.log("Chidren", children);
    

    return (
        <DataAPI.Provider value={{RealData , setRealData}}> 
        {children}
        </DataAPI.Provider>
    )

}

export default DataProvider
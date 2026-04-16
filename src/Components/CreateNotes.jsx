import React, { useContext, useEffect, useState } from 'react'
import ShowStoreNotes from './ShowStoreNotes'
import { DataAPI } from './ContextApi'

const CreateNotes = ({theme}) => {

    const {RealData , setRealData} = useContext(DataAPI)

    const [storeValue, setstoreValue] = useState('')
    const [textareaValue, settextareaValue] = useState('')
    
    useEffect(() => {
        localStorage.setItem("DataSetUp", JSON.stringify(RealData))
    }, [RealData])
    

  return (
    <div className={`h-screen w-full flex justify-center items-center p-10 ${theme === "light" ? "bg-white text-black" : "bg-black text-white"}`}>
      <div className='h-full w-full border-2p-5'>
        <div className='text-center'>
            <h2 className='text-3xl font-semibold'>Store Your Notes</h2>
            <form onSubmit={(e) => {
                e.preventDefault()

                const StructuerdData = {storeValue , textareaValue}
                setRealData((prev) => [...prev , StructuerdData])

                setstoreValue("")
                settextareaValue("")
            }} className='items-start mt-10' action="">
                <div className='flex items-start'>
                    <input required onChange={(e) => {
                    setstoreValue(e.target.value)
                }} value={storeValue} className='w-[70%]  px-5 py-3 outline-none border-2   text-xl rounded-lg font-semibold' type="text" placeholder='Enter Here Your Notes Title'/>
                <button className='bg-green-700 px-15 py-3 text-xl font-bold rounded-xl ml-5'>Store</button>
                </div>
                <textarea required value={textareaValue} onChange={(e) => {
                    settextareaValue(e.target.value)
                }} className='  outline-none block w-[80%] mt-5 px-5 py-2 border-2 rounded-xl min-h-20' placeholder='Type here' name="" id=""></textarea>
            </form>
        </div>
        
        <ShowStoreNotes />
      </div>

    </div>

  )
}

export default CreateNotes

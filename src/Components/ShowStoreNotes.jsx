import React, { useContext, useState } from "react";
import { IoEyeSharp } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
import { IoMdShareAlt } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { DataAPI } from "./ContextApi";

const ShowStoreNotes = () => {
  const { RealData, setRealData } = useContext(DataAPI);
  const [openIndex, setopenIndex] = useState(null);

  const [editIndex, setEditIndex] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const Toggle = (idx) => {
    setopenIndex(openIndex === idx ? null : idx);
  };

  const handleSave = (idx) => {
    const updated = [...RealData];

    updated[idx] = {...updated[idx],
      storeValue: editTitle,
      textareaValue: editDesc,
    };

    setRealData(updated);
    setEditIndex(null);
  };

  return (
    <div className="mt-10 flex flex-col gap-10">
      {RealData.length === 0 ? (
        <div>No Data</div>
      ) : (
        RealData.map((val, idx) => {
          return (
            <div
              key={idx}
              className="w-[90%]  shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] rounded-xl  font-semibold "
            >
              <div className="flex items-center h-15 px-5 justify-between">
                <div>
                  {editIndex === idx ? (
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      type="text"
                      className="border-2 rounded-sm px-5 py-1"
                    />
                  ) : (
                    <h1 className="text-xl">{val.storeValue}</h1>
                  )}
                </div>
                <div className="flex gap-5 text-2xl">
                  <IoEyeSharp
                    onClick={() => {
                      Toggle(idx);
                    }}
                  />
                  <MdEdit
                    onClick={() => {
                      setopenIndex(idx);
                      setEditIndex(idx);
                      setEditTitle(val.storeValue);
                      setEditDesc(val.textareaValue);
                    }}
                  />
                  <IoMdShareAlt onClick={() => {
                    const copyText = `Title :- ${val.storeValue}\n Description :- ${val.textareaValue}`
                    if (navigator.share){
                      navigator.share({text:copyText})
                    } else {
                      navigator.clipboard.writeText(copyText)
                      alert("Sharing not supported on this device ❌ Copied to clipboard ✅")
                    }
                  }} />
                  <MdDelete
                    onClick={() => {
                      const updated = RealData.filter((_, i) => i !== idx);
                      setRealData(updated);
                    }}
                  />
                </div>
              </div>
              <div
                className={` ${openIndex === idx ? "block" : "hidden"} px-2 py-2 border-t-2 min-h-50`}
              >
                {editIndex === idx ? (
                  <>
                    <textarea
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="w-full p-2 border-2 rounded-sm px-5 py-1"
                    />
                    <button
                      onClick={() => handleSave(idx)}
                      className="bg-green-500 px-4 py-1 mt-2 rounded "
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <p>{val.textareaValue}</p>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ShowStoreNotes;

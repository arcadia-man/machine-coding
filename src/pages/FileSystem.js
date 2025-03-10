import React, { useState, useEffect } from 'react'
import { FILE_SYSTEM } from '../constants/file-system.constant'
import File from '../components/File'
import { getFormatedCurrLocData } from '../utils/fileSystem';

const FileSystem = () => {
  const [currentLocId, setCurrentLocId] = useState(1);
  const [currentLocData, setCurrentLocData] = useState(getFormatedCurrLocData(currentLocId, FILE_SYSTEM));
  console.log(currentLocId, currentLocData, getFormatedCurrLocData(currentLocId, FILE_SYSTEM));
  
  
  useEffect(() => {
    setCurrentLocData(getFormatedCurrLocData(currentLocId, FILE_SYSTEM));
  }, [currentLocId])

  const handleOnClick = (ele) => {
    console.log("click id", ele)
    ele.isFolder && setCurrentLocId(ele.id);
  }

  return (
    <div id="filesystem-box" style={
      {
        width: "50%",
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        textAlign: "left",
        border: "1px solid black",
        padding: "10px"
      }
    }>
      {currentLocData?.name}
      {(currentLocData?.children || []).map((ele) => (
        <File
          key={ele.id}
          data={ele}
          onClick={() => handleOnClick(ele)}
        />
      )
      )}
    </div>
  )
}

export default FileSystem

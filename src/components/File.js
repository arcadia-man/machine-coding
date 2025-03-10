import React from 'react'

const File = ({ data, onClick }) => {
  return (
    <div onClick={onClick} className="file-click"
      style={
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
      {data.isFolder && <div
        style={
          {
            display: "flex",
            flexDirection: "row",
          }
        }
      ><div style={{ border: "1px solid black", width: "10px", maxHight: "5px", marginRight: "5px" }}></div> <span> {data.name} </span></div>}
      {!data.isFolder && <span>{data.name}  </span>}
    </div>
  )
}

export default File
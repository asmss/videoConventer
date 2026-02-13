import React, { useState, createContext } from "react";

export const videoContext = React.createContext();

const Provider = ({ children }) => {
    const [url, setUrl] = useState("")
    const [status,setStatus] = useState("idle")
    const [progress,setProgress] = useState(0)
    const [downloadUrl,setDownloadUrl] = useState("")
    const [format,setFormat] = useState("mp3")
    
   return(
    <videoContext.Provider value={{
        url,setUrl,
        status,setStatus,
        progress,setProgress,
        downloadUrl,setDownloadUrl,
        format,setFormat
    }}>
     {children}
    </videoContext.Provider>
   )
}

export default Provider
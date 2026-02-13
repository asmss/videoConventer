import React, { useContext, useEffect } from 'react'
import { videoContext } from '../context/useContext'
import socket from '../services/api'


function useConventerMethods() {
    const { url, setUrl, status, setStatus, format, setFormat, progress, setProgress, downloadUrl, setDownloadUrl } = useContext(videoContext)
    useEffect(() => {
        socket.on("progress-update", (data) => {
            setProgress(data.percent);
            if (status !== "processing") setStatus("processing");
        })
        const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

        socket.on("conversion-done", async (data) => {
            if (data.downloadUrl) {
                setDownloadUrl(data.downloadUrl);
                setProgress(prev => {
                    var current = prev;
                    const smoothFinish = async () => {
                        for (var i = current; i <= 100; i++) {
                            setProgress(i);
                            await sleep(40)
                        }
                    }
                    smoothFinish()
                    return prev;
                })
                setStatus("done")
            }
        })
        return () => {
            socket.off("progress-update");
            socket.off("conversion-done");
        }

    }, [status]);

    const handleConvert = () => {
        if (!url) return alert("lütfen bir link yapıştırın");
        setStatus("processing");
        setProgress(0);
        socket.emit("convert-request", { url, format: format });
    }

    return {handleConvert}
}

export default useConventerMethods
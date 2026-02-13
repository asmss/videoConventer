import React, { useContext } from 'react'
import { videoContext } from '../context/useContext'
import { CheckCircle2, Download } from "lucide-react";
function Download_section() {
    const { downloadUrl } = useContext(videoContext)
    return (
        <>
            <div className="download-section">
                <div className="success-text">
                    <CheckCircle2 size={20} /> Dosyanız İndirmeye Hazır!
                </div>

                <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="btn-download"
                >
                    <Download size={24} />
                    MÜZİĞİ CİHAZINA İNDİR
                </a>
            </div>
        </>
    )
}

export default Download_section
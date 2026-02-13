import React, { useContext } from 'react'
import { videoContext } from '../context/useContext'
function Progress_info() {
    const { progress } = useContext(videoContext)
    return (
        <>
            <div className="progress-info">
                <span>İşlem Durumu</span>
                <span style={{ fontFamily: 'monospace' }}>{progress}%</span>
            </div>
        </>
    )
}

export default Progress_info
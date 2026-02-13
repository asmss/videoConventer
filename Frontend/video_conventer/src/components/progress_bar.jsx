import React, { useContext } from 'react'
import { videoContext } from '../context/useContext'

function Progress_bar() {
    const { progress } = useContext(videoContext)

    return (
        <>
            <div className="progress-bar-bg">
                <div
                    className="progress-bar-fill"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </>
    )
}

export default Progress_bar
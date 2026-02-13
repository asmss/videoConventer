import React, { useContext } from 'react'
import { videoContext } from '../context/useContext'
import useConventerMethods from '../hooks/useConventerMethods'
import Progress_info from './progress_info'
import Progress_bar from './progress_bar'
import Download_section from './download_section'
import { Download, Loader2, CheckCircle2, MoreHorizontal } from "lucide-react";

function Card() {
    const { url, setUrl, status, setStatus, format, setFormat, progress, setProgress, downloadUrl, setDownloadUrl } = useContext(videoContext)
    const { handleConvert } = useConventerMethods()
    return (
        <div className='card'>
            <div className='input-group'>
                <input
                    type="text"
                    name="video-url"
                    id="video-url"
                    placeholder='youtube linkini buraya yapıştırın...'
                    className='input-field'
                    value={url}
                    spellCheck={false}
                    onChange={(e) => {
                        setUrl(e.target.value)
                        if (status === "done") setStatus("idle")
                    }}
                    disabled={status === "processing"}
                />

                <div className="select">
                    <select className="format-select"
                        id='format_select'
                        name='format_select'
                        onChange={(e) => setFormat(e.target.value)}
                        value={format}
                        disabled={status === "processing"
                        }
                    >
                        <option value="mp3">MP3</option>
                        <option value="mp4">MP4</option>
                        <option value="wav">WAV</option>
                    </select>
                </div>
                <button
                    onClick={handleConvert}
                    disabled={status === "processing"}
                    className={`btn-main ${status === 'processing' ? 'btn-processing' :
                        progress == 100 ? 'btn-done' : 'btn-blue'
                        }`}
                >
                    {status === 'processing' ? (
                        <> <Loader2 className="spin" size={20} /> Dönüştürülüyor... </>
                    ) : status === 'done' ? (
                        progress === 100 ? (
                            <> <CheckCircle2 size={20} /> Tamamlandı! </>
                        ) : (
                            <> <MoreHorizontal className="pulse" size={20} /> Hazırlanıyor... </>
                        )
                    ) : (
                        <> <Download size={20} /> Hemen Dönüştür </>
                    )}
                </button>
            </div>

            {status !== 'idle' && (
                <div className="progress-panel">
                    <Progress_info />
                    <Progress_bar />

                    {progress == 100 && downloadUrl && (
                        <Download_section />
                    )}
                </div>
            )}
        </div>

    )
}

export default Card
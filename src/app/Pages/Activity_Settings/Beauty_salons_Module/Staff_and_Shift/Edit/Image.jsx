'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

function Image() {
  const { t } = useTranslation()
  const inputRef = useRef(null)

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const handleSelect = (selectedFile) => {
    if (!selectedFile) return

    setFile(selectedFile)
    setPreview(URL.createObjectURL(selectedFile))
  }

  const handleRemove = () => {
    setFile(null)
    setPreview(null)
    if (inputRef.current) inputRef.current.value = ''
  }
  return (
    <>

    <section className="w-full">
      <div className="  flex flex-col gap-3">
        <h2 className="text-[#364152] text-lg font-medium">
          {t('Selecting a profile picture')}
        </h2>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleSelect(e.target.files?.[0])}
          className="hidden"
        />

        <div
          onClick={() => inputRef.current?.click()}
          className="relative border border-dashed border-[#CDD5DF] hover:border-primary rounded-3px h-28 flex flex-col items-center justify-center gap-2 cursor-pointer overflow-hidden transition-colors duration-200"
        >
          {preview ? (
            <>
              <img
                src={preview}
                alt={file?.name || 'Uploaded image'}
                className="w-full h-full object-contain p-1"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRemove()
                }}
                className="absolute top-2 end-2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-red-50 text-[#D92D20] border border-[#F97066]/40 flex items-center justify-center shadow-xs cursor-pointer transition-colors duration-200"
              >
                <img src="/images/icons/delete Red.svg" alt="" />
              </button>
            </>
          ) : (
            <>
              <img src="/images/icons/uploadd_gray.svg" alt="" />
              <span className="text-[#697586] text-xs font-normal">
                {t('Click to upload an image')}
              </span>
            </>
          )}
        </div>
      </div>
    </section>
      
    </>
  )
}

export default Image
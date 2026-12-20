'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

function UploadBox({ title, placeholder, file, preview, onSelect, onRemove }) {
  const inputRef = useRef(null)

  return (
    <div className="border border-[#E3E8EF] bg-white rounded-3px p-4 flex flex-col gap-3">
      <h2 className="text-[#364152] text-sm font-medium">{title}</h2>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          const selected = e.target.files?.[0]
          if (selected) onSelect(selected)
        }}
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
              alt={file?.name || title}
              className="w-full h-full object-contain p-1"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onRemove()
                if (inputRef.current) inputRef.current.value = ''
              }}
              className="absolute top-2 end-2 z-10 w-7 h-7 rounded-full bg-white/90 hover:bg-red-50 text-[#D92D20] border border-[#F97066]/40 flex items-center justify-center shadow-xs cursor-pointer transition-colors duration-200"
            >
              <img src="/images/icons/delete Red.svg" alt="" />
            </button>
          </>
        ) : (
          <>
          <img src="/images/icons/uploadd_gray.svg" alt="" />
            <span className="text-[#697586] text-xs font-normal">{placeholder}</span>
          </>
        )}
      </div>
    </div>
  )
}

function UploadImages() {
  const { t } = useTranslation()

  const [logoFile, setLogoFile] = useState(null)
  const [logoPreview, setLogoPreview] = useState(null)

  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)

  useEffect(() => {
    return () => {
      if (logoPreview) URL.revokeObjectURL(logoPreview)
    }
  }, [logoPreview])

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
    }
  }, [imagePreview])

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <UploadBox
        title={t('Add a logo')}
        placeholder={t('Click to upload a logo')}
        file={logoFile}
        preview={logoPreview}
        onSelect={(file) => {
          if (logoPreview) URL.revokeObjectURL(logoPreview)
          setLogoFile(file)
          setLogoPreview(URL.createObjectURL(file))
        }}
        onRemove={() => {
          if (logoPreview) URL.revokeObjectURL(logoPreview)
          setLogoFile(null)
          setLogoPreview(null)
        }}
      />

      <UploadBox
        title={t('Illustrative image')}
        placeholder={t('Click to upload an image')}
        file={imageFile}
        preview={imagePreview}
        onSelect={(file) => {
          if (imagePreview) URL.revokeObjectURL(imagePreview)
          setImageFile(file)
          setImagePreview(URL.createObjectURL(file))
        }}
        onRemove={() => {
          if (imagePreview) URL.revokeObjectURL(imagePreview)
          setImageFile(null)
          setImagePreview(null)
        }}
      />
    </section>
  )
}

export default UploadImages

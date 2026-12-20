'use client'
import React from 'react'
import Content from './Content'
import { useTranslation } from 'react-i18next'

function CommercialProfilePage() {
  const {t} = useTranslation()
  return (
    <>
      <Content /> 

      {/* btn */}
      <div className='my-4 w-[30%]'>
        <button
          type="button"
          className='bg-primary text-white font-medium h-14 w-full cursor-pointer rounded-3px shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center'
        >
          {t('Save business profile data')}
        </button>
      </div>

    </>
  )
}

export default CommercialProfilePage
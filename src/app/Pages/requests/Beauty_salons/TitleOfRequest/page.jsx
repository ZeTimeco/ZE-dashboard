'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

function TitleOfRequestPage() {
  const {t} = useTranslation()

  return (
    <>
      <div className='flex gap-4'>
    
        <div className='relative w-fit h-14 bg-primary text-white rounded-3px flex items-center p-2.5'>
          <span>مالك</span>
          <span
            className={`absolute -bottom-1 -end-2 w-3.5 h-3.5 rounded-full border-2 border-white bg-amber-400 transition-colors duration-200`}
            title='ddd'
          />
        </div>
        <div>
          <h1 className='text-[#364152] text-xl font-bold'>{t('Schedule and reservations')}</h1>
          <h3 className='text-[#4B5565] text-lg font-normal'>{t("Today's appointments and new booking requests")}</h3>
        </div>

      </div>
    
      
    </>
  )
}

export default TitleOfRequestPage
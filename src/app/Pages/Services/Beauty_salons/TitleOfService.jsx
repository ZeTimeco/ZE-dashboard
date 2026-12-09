'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

function TitleOfService({setOpenAdd}) {
  const {t} = useTranslation()
  return (
    <>
      <div className='flex justify-between'>
        <div className='flex gap-4'>
      
          <div className='relative w-fit h-14 bg-primary text-white rounded-3px flex items-center p-2.5'>
            <span>مالك</span>
            <span
              className={`absolute -bottom-1 -end-2 w-3.5 h-3.5 rounded-full border-2 border-white bg-amber-400 transition-colors duration-200`}
              title='ddd'
            />
          </div>
          <div>
            <h1 className='text-[#364152] text-xl font-bold'>{t('Branch Services Directory')}</h1>
            <h3 className='text-[#4B5565] text-lg font-normal'>{t("Packages, prices, and number of sessions")}</h3>
          </div>

        </div>

        <button 
          onClick={()=>setOpenAdd(true)} 
          className='w-[15%] h-14 bg-primary text-white rounded-3px cursor-pointer '
        >
          {t('Add service')}
        </button>
      </div>
    </>
  )
}

export default TitleOfService
"use client"
import React from 'react'
import { useTranslation } from 'react-i18next'

function Filter() {
  const {t} = useTranslation()
  return (
    <>
      <section className='rtl:w-[50%] ltr:w-[80%] grid grid-cols-4 gap-4 mt-4'>

        <button className='border border-[#CDD5DF] text-[#364152] text-lg font-normal h-14 px-4 rounded-full cursor-pointer'>{t('everyone')}</button>
        <button className='border border-[#CDD5DF] text-[#364152] text-lg font-normal h-14 px-4 rounded-full cursor-pointer'>{t('Awaiting confirmation')}</button>
        <button className='border border-[#CDD5DF] text-[#364152] text-lg font-normal h-14 px-4 rounded-full cursor-pointer'>{t('Under implementation')}</button>
        <button className='border border-[#CDD5DF] text-[#364152] text-lg font-normal h-14 px-4 rounded-full cursor-pointer'>{t('Home visits')}</button>


      </section>

      
    </>
  )
}

export default Filter
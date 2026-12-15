"use client"
import React from 'react'
import { useTranslation } from 'react-i18next'

function Filter({getSericesSalon}) {
  const {t} = useTranslation()
  return (
    <>
      <section className=' flex  gap-4 mt-4'>
        {getSericesSalon?.tabs?.map((tab)=>(
          <button className='border border-[#CDD5DF]  text-[#364152] text-lg font-normal h-14 px-5 rounded-full cursor-pointer'>{tab?.name}</button>
        ))}
        

      </section>

      
    </>
  )
}

export default Filter
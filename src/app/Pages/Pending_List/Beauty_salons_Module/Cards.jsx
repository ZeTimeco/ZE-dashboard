"use client"
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import AddPage from './Add/page'

function Cards() {
  const {t} = useTranslation()


  return (
    <main className='grid grid-cols-2 gap-6 mt-6  ' >

    <section className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] p-4 rounded-3px '>
      <div className='flex justify-between'>

        <div className='flex gap-1'>
          <p className='bg-primary w-10 h-10 rounded-full text-white flex justify-center items-center'>#1</p>
          <div className='flex flex-col gap-px'>
            <h1 className='text-[#364152] text-base font-medium'>فاطمة المنصور</h1>
            <h3 className='text-[#939393] text-base font-normal'>مناكير سبا وأظافر جل متكاملة • سارة السيد</h3>
          </div>
        </div>

        <div>
          <p className='flex gap-1'>
            <span><img src="/images/icons/clock-yellow.svg" alt="" /></span>
            <span className='text-[#364152] text-sm font-normal'>12 دقيقة انتظار</span>
          </p>

          <p className='text-[#939393] text-sm font-normal'>انضم عند 11:15</p>
        </div>
        
      </div>

      <div className='border border-[#E3E8EF] my-4'></div>

      {/* btn */}
      <div className='flex gap-2'>
        <div className='flex gap-2 w-[80%]'>
          <button className='w-full border border-primary bg-[#FDF7E8] text-primary h-14 px-4 rounded-3px cursor-pointer'>
            {t('Calling the customer')}
          </button>

          <button className='w-full bg-primary  text-white h-14 px-4 rounded-3px cursor-pointer'>
            {t('Start Service')}
          </button>
        </div>
        <div className='flex gap-2  w-[20%]'>
          <button className='border border-[#DDDDDD66] bg-[#FDFDFD] w-full rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/arrow-up.svg" alt="" /></button>
          <button className='border border-[#DDDDDD66] bg-[#FDFDFD] w-full rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/ArrowDown_gray.svg" alt="" /></button>
        </div>
      </div>

    </section>


      
    </main>
  )
}

export default Cards
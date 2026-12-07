'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'

function BasicInfoPage() {
  const {t} = useTranslation()

  return (
    <main className='shadow-[0_0_4px_0_rgba(0,0,0,0.30)] p-4 rounded-3px'>
      <header className='flex justify-between '>
        <div className='flex flex-col gap-1 text-[#697586] text-base font-normal'>
          <h1>{t('Booking number')} / #BK-101 </h1>
          <h3>{t('Booking type')} /  خدمة منزلية </h3>
        </div>

        <p>status</p>
      </header>

      <div className="border border-[#E3E8EF] my-4" />

      <h1 className='text-[#121926] text-xl font-medium'>تنظيف وبديكير كلاسيكس</h1>

      <div className="border border-[#E3E8EF] my-4" />

      <section className='flex justify-between'>
        <p className='flex gap-1'>
          <span><img src="/images/icons/calendar-gray.svg" alt="" /></span>
          <span className='text-[#575757] text-base font-normal'>2026/11/8</span>
        </p>
        <p className='flex gap-1'>
          <span><img src="/images/icons/clock-black.svg" alt="" /></span>
          <span className='text-[#575757] text-base font-normal'>02:10 م</span>
        </p>

      </section>


      
    </main>
  )
}

export default BasicInfoPage
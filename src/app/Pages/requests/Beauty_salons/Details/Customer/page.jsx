"use client"
import { t } from 'i18next'
import React from 'react'
import { useTranslation } from 'react-i18next'

function CustomerPage({getBookingDetails}) {
  const {t} = useTranslation()

  return (
    <main className='shadow-[0_0_4px_0_rgba(0,0,0,0.30)] p-4 rounded-3px flex justify-between'>

      <section className='flex gap-2'>
        <div className='w-11 h-11 bg-[#E3E8EF] rounded-full flex justify-center items-center'>
          <img src="/images/icons/user_gray.svg" alt="" />
        </div>
        <div className='flex flex-col gap-1'>
          <p className='text-[#808080] text-base font-normal'>{t('Customer')}</p>
          <p className='text-[#0B2C3E] text-base font-medium'> {getBookingDetails?.customer_name}</p>
        </div>
      </section>

      <section className='flex items-center gap-4'>
        <button className='border border-primary w-11 h-11 rounded-full flex justify-center items-center cursor-pointer'>
          <img src="/images/icons/chat_yellow.svg" alt="" />
        </button>

        <a
          href={`tel:${getBookingDetails?.customer_phone}`}
          className='border border-primary w-11 h-11 rounded-full flex justify-center items-center cursor-pointer'
        >
          <img src="/images/icons/call_yellow.svg" alt="Call" />
        </a>

      </section>
      
    </main>
  )
}

export default CustomerPage
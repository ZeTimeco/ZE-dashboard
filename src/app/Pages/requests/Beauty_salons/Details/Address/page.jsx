"use client"
import { t } from 'i18next'
import React from 'react'
import { useTranslation } from 'react-i18next'

function AddressPage({getBookingDetails}) {
  const {t} = useTranslation()

  return (
    <main className='shadow-[0_0_4px_0_rgba(0,0,0,0.30)] p-4 rounded-3px flex justify-between'>

      <section className='flex gap-2'>
        <div>
          <img src="/images/icons/location2.svg" alt="" />
        </div>

        <p className='text-[#0F022E] text-base font-normal'>{t('the address')}</p>
      </section>

      <section className='flex items-center gap-4'>
        <button className='border border-primary w-11 h-11 rounded-full flex justify-center items-center cursor-pointer'>
          <img src="/images/icons/maps-location-yellow.svg" alt="" />
        </button>

        <button className='border border-primary w-11 h-11 rounded-full flex justify-center items-center cursor-pointer'>
          <img src="/images/icons/shareYellow.svg" alt="" />
        </button>

      </section>
      
    </main>
  )
}

export default AddressPage
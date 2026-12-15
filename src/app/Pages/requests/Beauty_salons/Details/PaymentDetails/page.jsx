"use client"
import React from 'react'
import { useTranslation } from 'react-i18next'
import Button from '@mui/material/Button'

function PaymentDetailsPage({getBookingDetails}) {
  const {t} = useTranslation();

  return (
    <main className='shadow-[0_0_4px_0_rgba(0,0,0,0.30)] p-4 rounded-3px '>
      <h1 className='text-[#364152] text-lg font-medium'>{t('Payment details')}</h1>
      
      <section className='flex flex-col gap-2 my-4'>
        <div className='flex justify-between'>
            <h2 className='text-[#575757] text-base font-medium'>{t('the price')}</h2>
            <h1 className='text-[#575757] text-base font-medium'>{getBookingDetails?.total_amount}  {t('EGP')}</h1>
        </div>

        <div className='flex justify-between'>
            <h2 className='text-[#575757] text-base font-medium'>{t('Discount value')}</h2>
            <h1 className='text-[#F04438] text-base font-medium'> 0 {t('EGP')}</h1>
        </div>

        <div className='flex justify-between'>
            <h2 className='text-[#575757] text-base font-medium'>{t('payment method')}</h2>
            <h1 className='text-primary text-base font-medium'>{getBookingDetails?.payment_method} </h1>
        </div>

        <div className='border border-dashed border-[#CDD5DF] my-2'></div>

        <div className='flex justify-between'>
            <h2 className='text-[#0F022E] text-lg font-medium'>{t('Total amount')}</h2>
            <h1 className='text-primary text-lg font-semibold'>{getBookingDetails?.total_amount} {t('EGP')}</h1>
        </div>

      </section>

      <button className='w-full h-14 bg-[#E3E8EF] text-[#9AA4B2] text-base font-medium rounded-3px '>
        {t('The invoice has not yet been issued.')}
      </button>


    </main>
  )
}

export default PaymentDetailsPage
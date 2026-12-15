"use client"
import React from 'react'
import { useTranslation } from 'react-i18next'

function ServicesPage({getBookingDetails}) {
  const {t} = useTranslation()
  return (
    <main className='shadow-[0_0_4px_0_rgba(0,0,0,0.30)] p-4 rounded-3px '> 
      <h1 className='text-[#364152] text-lg font-medium'>{t('Services')}</h1>

      {getBookingDetails?.items.map((service)=>(
        <main key={service?.id}>
          <section className='flex justify-between' >
            <div className='text-[#364152] font-normal  flex flex-col gap-1'>
              <p className='text-base'> {service?.service_name}</p>
              <p className='text-sm'>
                <span>{t('Booking period')} : </span>
                <span>{service?.duration_minutes} {t('minute')}</span>
              </p>
            </div>

            <div className='flex gap-2 items-center'>
              <p className='w-fit h-fit p-1 rounded-full bg-primary text-white '>{service?.stylist?.name?.split(' ').map((name)=>name[0]).join('.')}</p>
              <p className='text-[#364152] text-base font-normal '> {service?.stylist?.name}</p>
            </div>

          

          </section>

          <div className="border border-[#E3E8EF] my-4" />
        </main>
      ))}

      
    </main>
  )
}

export default ServicesPage
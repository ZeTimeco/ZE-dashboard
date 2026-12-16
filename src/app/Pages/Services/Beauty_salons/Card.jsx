'use client'
import { t } from 'i18next'
import React, { useState } from 'react'
import EditPage from './Edit/page';

function Card({getSericesSalon, loading = false}) {
  const [isSelected, setIsSelected] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const[openEdit , setOpenEdit] = useState(false)
  const services = getSericesSalon?.services || []

  if (loading && services.length === 0) {
    return (
      <main className='grid grid-cols-2 gap-6 mb-4'>
        <div className='col-span-2 text-center py-8 text-[#697586] text-sm'>
          {t('Loading...')}
        </div>
      </main>
    )
  }

  if (!loading && services.length === 0) {
    return (
      <main className='grid grid-cols-2 gap-6 mb-4'>
        <div className='col-span-2 text-center py-8 text-[#697586] text-sm'>
          {t('No services found')}
        </div>
      </main>
    )
  }

  return (
    <>

      <main className='grid grid-cols-2 gap-6 mb-4'>
        {services.map((service)=>(
          <section key={service?.id} className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] p-4 flex flex-col gap-2'>

            <div className='flex justify-between'>
              <p className='border border-[#F79009] bg-[#FFFAEB] text-[#DC6803] w-fit px-2 rounded-full'>{service?.classification?.name}</p>
              <h1 className='text-[#151515] text-base font-bold'>{service?.price}</h1>
            </div>

            <div className='flex justify-between'>
              <h1 className='text-[#364152] text-lg font-medium'>{service?.name}</h1>
              <button 
                onClick={()=>{
                  setSelectedId(service.id);
                  setOpenEdit(true)
                }}
                className='flex gap-1 cursor-pointer'>
                <span><img src="/images/icons/EditYellow.svg" alt="" /></span>
                <span className='text-primary text-base font-normal'>{t('Service modification')}</span>
              </button>
            </div>

            <div className='flex justify-between'>
              <p className='flex gap-1 text-[#364152] text-base font-normal'>
                <span><img src="/images/icons/clock-orange.svg" alt="" /></span>
                <span>{service?.duration_minutes} {t('minute')}</span>
              </p>

              <button
                className={`border w-fit py-1 px-2 rounded-full transition-all duration-200 cursor-pointerborder-[#F79009] bg-[#FFFAEB] text-[#DC6803] `}
              >
                {service?.is_home_service ? 'زيارة منزلية (+70 ر.س) ' : 'تفعيل الزيارة منزلية'}
              </button>
            </div>

          </section>
        ))}
        
      </main>

      <EditPage open={openEdit} setOpen={setOpenEdit}  id={selectedId}/>
    </>
  )
}

export default Card
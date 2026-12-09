'use client'
import { t } from 'i18next'
import React, { useState } from 'react'
import EditPage from './Edit/page';

function Card() {
  const [isSelected, setIsSelected] = useState(false);
  const[openEdit , setOpenEdit] = useState(false)
  return (
    <>

      <main className='grid grid-cols-2 gap-6'>
        <section className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] p-4 flex flex-col gap-2'>

          <div className='flex justify-between'>
            <p className='border border-[#F79009] bg-[#FFFAEB] text-[#DC6803] w-fit px-2 rounded-full'>الشعر</p>
            <h1 className='text-[#151515] text-base font-bold'>280 ر.س </h1>
          </div>

          <div className='flex justify-between'>
            <h1 className='text-[#364152] text-lg font-medium'>قص وسشوار ملكي فاخر</h1>
            <button 
              onClick={()=>setOpenEdit(true)}
              className='flex gap-1 cursor-pointer'>
              <span><img src="/images/icons/EditYellow.svg" alt="" /></span>
              <span className='text-primary text-base font-normal'>{t('Service modification')}</span>
            </button>
          </div>

          <div className='flex justify-between'>
            <p className='flex gap-1 text-[#364152] text-base font-normal'>
              <span><img src="/images/icons/clock-orange.svg" alt="" /></span>
              <span>45 دقيقة </span>
            </p>

            <button
              onClick={() => setIsSelected(!isSelected)}
              className={`border w-fit py-1 px-2 rounded-full transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-[#F79009] bg-[#FFFAEB] text-[#DC6803]'
                  : 'border-[#9E9E9E] bg-[#F0F0F0] text-[#8E8E8E]'
              }`}
            >
              {isSelected ? 'زيارة منزلية (+70 ر.س) ' : 'تفعيل الزيارة منزلية'}
            </button>
          </div>

        </section>
      </main>

      <EditPage open={openEdit} setOpen={setOpenEdit}/>
    </>
  )
}

export default Card
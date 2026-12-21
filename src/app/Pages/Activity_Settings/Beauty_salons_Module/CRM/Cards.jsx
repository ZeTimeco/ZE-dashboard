'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Details from './Dialog/Details'

function Cards() {
  const {t} = useTranslation()
  const [openDetails , setOpenDetails] = useState(false)
  return (
    <>
      <main className='flex flex-col gap-4'>
        <article className='border border-[#DBDBDB] p-2 rounded-3px cursor-pointer' onClick={()=>setOpenDetails(true)}>
          {/*  */}
          <section className='flex justify-between '>
            <div className='flex gap-2'>
              <div className='w-11 h-11 rounded-full'>
                <img src="/images/woman.svg" alt="" />
              </div>

              <div className='flex flex-col gap-1'>
                <h1 className='text-[#364152] text-base font-medium'>لينا الحارثي</h1>
                <h4 className='flex gap-1'>
                  <img src="/images/icons/call_yellow.svg" alt="" />
                  <span className='text-[#919191] text-sm font-normal '>1447885522</span>
                </h4>

              </div>
            </div>

            <div>
              <h1 className='text-primary text-base font-semibold'>2548 ر.س</h1>
            </div>

          </section>

          {/* Allergy Alert */}
          <section className='mt-2'>
            <div className='flex gap-2'>
              <h2 className='text-[#F25C05] text-sm font-medium'>{t('Allergy Alert')} : </h2>
              <div className='flex gap-2'>
                  <p className='text-[#F25C05] text-xs font-normal bg-[#FEEFE6] px-2 py-1 rounded-full'>حساسية اللاتكس (المطاط)</p>

              </div>
            </div>
          </section>
        </article>
        
      </main>


      <Details  open={openDetails} setOpen={setOpenDetails}/>
    </>
  )
}

export default Cards
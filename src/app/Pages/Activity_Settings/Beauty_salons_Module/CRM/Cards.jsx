'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Details from './Dialog/Details'

function Cards() {
  const {t} = useTranslation()
  const [openDetails , setOpenDetails] = useState(false)
  return (
    <>
      <main className='flex flex-col gap-4'>
        <motion.article
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(0, 0, 0, 0.06)' }}
          whileTap={{ scale: 0.995 }}
          className='border border-[#DBDBDB] hover:border-primary/50 bg-white p-3 rounded-3px cursor-pointer transition-colors duration-200'
          onClick={()=>setOpenDetails(true)}
        >
          {/*  */}
          <section className='flex justify-between '>
            <div className='flex gap-2'>
              <div className='w-11 h-11 rounded-full overflow-hidden'>
                <img src="/images/woman.svg" alt="" className='w-full h-full object-cover transition-transform duration-300 hover:scale-105' />
              </div>

              <div className='flex flex-col gap-1'>
                <h1 className='text-[#364152] text-base font-medium'>لينا الحارثي</h1>
                <h4 className='flex gap-1 items-center'>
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
            <div className='flex gap-2 items-center'>
              <h2 className='text-[#F25C05] text-sm font-medium'>{t('Allergy Alert')} : </h2>
              <div className='flex gap-2'>
                  <p className='text-[#F25C05] text-xs font-normal bg-[#FEEFE6] px-2 py-1 rounded-full'>حساسية اللاتكس (المطاط)</p>

              </div>
            </div>
          </section>
        </motion.article>
        
      </main>


      <Details  open={openDetails} setOpen={setOpenDetails}/>
    </>
  )
}

export default Cards
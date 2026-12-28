'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Transfer from './Dialog/Transfer';
import { useRouter } from 'next/navigation';

function Cards() {
  const {t} = useTranslation()

  const [selectedDay, setSelectedDay] = useState("Saturday");
  const days = [
    "Saturday",
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];

  const [openTransfer , setOpenTransfer] = useState(false)
  const router = useRouter()
  return (
    <>
      <main className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        <motion.article
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(0, 0, 0, 0.06)' }}
          className='border border-[#DBDBDB] hover:border-primary/40 bg-white flex flex-col gap-2 p-4 rounded-3px transition-colors duration-200'
        >
          <section className='flex justify-between '>
            <div className='flex gap-2'>
              <div className='w-11 h-11 rounded-full'>
                <img src="/images/woman.svg" alt="" />
              </div>

              <div className='flex flex-col gap-1'>
                <h1 className='text-[#364152] text-base font-medium'>أحمد حسن</h1>
                <h4 className='text-primary text-base font-normal'>أخصائي حلاقة وتصفيف رجالي</h4>
              </div>
            </div>

            <div>
              <h4 className='flex gap-1'>
                <img src="/images/icons/star.svg" alt="" />
                <span className='text-[#191919] text-sm font-normal '>4.8</span>
              </h4>
            </div>

          </section>

          <section className='grid grid-cols-2'>
            <h5 className='flex gap-1 '>
              <span className='flex items-center'><img src="/images/icons/location.svg" alt="" className='w-3.5 h-3.5'/></span>
              <span className='text-[#919191] text-sm font-normal'>فرع برج المملكة الرئيسي</span>
            </h5>
            <h5 className='flex gap-1 '>
              <span className='flex items-center'><img src="/images/icons/moon_yellow.svg" alt="" /></span>
              <span className='text-[#919191] text-sm font-normal'>مسائي (15:00 - 22:30)</span>
            </h5>
          </section>

          <section className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <div
                key={day}
                className={`text-center text-sm font-medium h-10 flex items-center justify-center rounded-3px
                  ${
                    day === "Monday"
                      ? "bg-primary text-white"
                      : "bg-[#F1F1F1] text-[#9A9A9A]"
                  }`}
              >
                {t(day)}
              </div>
            ))}
          </section>

          <section className="flex items-center gap-1.5 w-full mt-4" dir="rtl">
            {/* Active */}
            <div className="flex-1 h-10 px-2 flex items-center justify-center gap-1 rounded-full border border-[#D4AF37] bg-[#FFFCF3] text-primary text-sm whitespace-nowrap cursor-pointe">
              {t('Inside the salon only')}
            </div>

            {/* Edit File */}
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={()=>router.push(`/Pages/Activity_Settings/Beauty_salons_Module/Staff_and_Shift/Edit`)} className="flex-1 h-10 px-2 flex items-center justify-center gap-1 rounded-full border border-[#D9D9D9] hover:border-primary/60 bg-white text-[#444444] text-sm whitespace-nowrap cursor-pointer transition-colors duration-200">
              <img src="/images/icons/EditBlack.svg" alt="" className="w-4 h-4" />
              {t('Edit file')}
            </motion.button>

            {/* Availability */}
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="flex-1 h-10 px-2 flex items-center justify-center gap-1 rounded-full border border-[#D9D9D9] hover:border-primary/60 bg-white text-[#444444] text-sm whitespace-nowrap cursor-pointer transition-colors duration-200">
              <img src="/images/icons/clock.svg" alt="" className="w-4 h-4" />
              {t('Shift')}
            </motion.button>

            {/* Transfer */}
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={()=>setOpenTransfer(true)} className="flex-1 h-10 px-2 flex items-center justify-center gap-1 rounded-full border border-[#D9D9D9] hover:border-primary/60 bg-white text-[#444444] text-sm whitespace-nowrap cursor-pointer transition-colors duration-200">
              <img src="/images/icons/rotate.svg" alt="" className="w-4 h-4" />
              {t('transfer')}
            </motion.button>
          </section>
        </motion.article>
        
      </main>


      <Transfer open={openTransfer} setOpen={setOpenTransfer} />
      
    </>
  )
}

export default Cards
'use client'
import React from 'react'
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';


function BoxPage({getDashboard}) {
  const {t} = useTranslation();

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.07,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <>
      <main className='grid grid-cols-2  lg1:grid-cols-4 gap-4'>

        {/* Pending procedures */}
        <motion.div 
          custom={0}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className='group relative overflow-hidden bg-white border border-slate-200/85 rounded-3px p-5 shadow-xs hover:shadow-lg hover:border-[#FDF7E8] transition-all duration-300'
        >
          <div className='flex items-center gap-3.5'>
            <div className='w-12 h-12 flex justify-center items-center bg-[#FDF7E8] rounded-3px group-hover:scale-110 group-hover:bg-amber-100/80 transition-all duration-300 shadow-xs'>
              <img src="/images/icons/clock_orange.svg" alt="" className='w-6 h-6 transition-transform duration-300 group-hover:rotate-3' />
            </div>
            <p className='text-[#4B5565] font-medium text-sm lg1:text-base group-hover:text-slate-900 transition-colors'>
              {t("Pending procedures")}
            </p>
          </div>
          <div className='mt-4 '>
            <p className='text-[#364152] text-lg  font-medium tracking-tight'>
              {getDashboard?.stats?.pending_bookings} {t('Reservations')}
            </p>
          </div>
          <div className='absolute -bottom-6 -left-6 w-20 h-20 bg-red-500/5 rounded-3px blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500'></div>
        </motion.div>
      
        {/* Today's revenue */}
        <motion.div 
          custom={1}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className='group relative overflow-hidden bg-white border border-slate-200/85 rounded-3px p-5 shadow-xs hover:shadow-lg hover:border-[#F9F5E8] transition-all duration-300'
        >
          <div className='flex items-center gap-3.5'>
            <div className='w-12 h-12 flex justify-center items-center bg-[#F9F5E8]  rounded-3px group-hover:scale-110 group-hover:bg-yellow-100/80 transition-all duration-300 shadow-xs'>
              <img src="/images/icons/save-money-dollar-Yellow.svg" alt="" className='w-6 h-6 transition-transform duration-300 group-hover:rotate-3' />
            </div>
            <p className='text-[#4B5565] font-medium text-sm lg1:text-base group-hover:text-slate-900 transition-colors'>
              {t("Today's revenue")}
            </p>
          </div>
          <div className='mt-4'>
            <p className='text-[#364152] text-lg font-medium tracking-tight'>
              {getDashboard?.stats?.today_revenue?.amount} {t('EGP')}
            </p>
          </div>
          <div className='absolute -bottom-6 -left-6 w-20 h-20 bg-emerald-500/5 rounded-3px blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500'></div>
        </motion.div>

        {/* Direct waiting list */}
        <motion.div 
          custom={2}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className='group relative overflow-hidden bg-white border border-slate-200/85 rounded-3px p-5 shadow-xs hover:shadow-lg hover:border-[#EDE7FD] transition-all duration-300'
        >
          <div className='flex items-center gap-3.5'>
            <div className='w-12 h-12 flex justify-center items-center bg-[#EDE7FD]  rounded-3px group-hover:scale-110 group-hover:bg-violet-100/80 transition-all duration-300 shadow-xs'>
              <img src="/images/icons/user-group_blue.svg" alt="" className='w-6 h-6 transition-transform duration-300 group-hover:rotate-3' />
            </div>
            <p className='text-[#4B5565] font-medium text-sm lg1:text-base group-hover:text-slate-900 transition-colors'>
              {t('Direct waiting list')}
            </p>
          </div>
          <div className='mt-4 '>
            <p className='text-[#364152] text-lg font-medium tracking-tight'>
              {getDashboard?.stats?.live_queue_count} {t('Waiting')}
            </p>
          </div>
          <div className='absolute -bottom-6 -left-6 w-20 h-20 bg-amber-500/5 rounded-3px blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500'></div>
        </motion.div>

        {/* The service is now available */}
        <motion.div 
          custom={3}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className='group relative overflow-hidden bg-white border border-slate-200/85 rounded-3px p-5 shadow-xs hover:shadow-lg hover:border-[#E2FFF9] transition-all duration-300'
        >
          <div className='flex items-center gap-3.5'>
            <div className='w-12 h-12 flex justify-center items-center bg-[#E2FFF9]  rounded-3px group-hover:scale-110 group-hover:bg-green-100/80 transition-all duration-300 shadow-xs'>
              <img src="/images/icons/true_circle.svg" alt="" className='w-6 h-6 transition-transform duration-300 group-hover:rotate-3' />
            </div>
            <p className='text-[#4B5565] font-medium text-sm lg1:text-base group-hover:text-slate-900 transition-colors'>
              {t('The service is now available')}
            </p>
          </div>

          <div className='mt-4 '>
            <p className='text-[#364152] text-lg font-medium tracking-tight flex items-center gap-1.5'>
              {getDashboard?.stats?.in_service_now} {t('Customers')}
            </p>
          </div>
          <div className='absolute -bottom-6 -left-6 w-20 h-20 bg-violet-500/5 rounded-3px blur-xl pointer-events-none group-hover:scale-150 transition-transform duration-500'></div>
        </motion.div>
      
      </main>
      
    </>
  )
}

export default BoxPage
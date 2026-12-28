'use client'
import React from 'react'
import Image from './Image'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'
import Form from './Form'
import Day_Time from './Day_Time'
import SwitchForm from './SwitchForm'

function Addpage() {
  const {t} = useTranslation()
  return (
    <MainLayout>
      <MotionConfig reducedMotion="user">
        <motion.header
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className='flex flex-col gap-px'
        >
          <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new team member')}</h1>
          <h3 className='text-[#4B5565] text-lg font-normal'>{t('Register a hairstylist, barber, or beauty specialist for your salon')}</h3>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut', delay: 0.04 }}
          className='my-6 border border-[#E6E6E6] bg-white p-8 rounded-3px flex flex-col gap-4 shadow-2xs'
        >
          <Image/>
          <Form/>
          <Day_Time/>
          <SwitchForm/>


          {/* btn */}
          <section className='flex justify-between gap-4 w-full my-4 '>
            <motion.button
              type="button"
              whileHover={{ scale: 1.015, backgroundColor: '#F9FAFB' }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className='w-full md:w-[20%] h-14 border border-[#697586] text-[#697586] text-base font-medium rounded-3px transition-all cursor-pointer'
            >
              {t('cancel')}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className='w-full md:w-[20%] h-14 bg-primary text-white text-base font-medium rounded-3px shadow-xs hover:shadow-md transition-all cursor-pointer'
            >
              {t('Employee Registration')}
            </motion.button>
          </section>
        </motion.div>
      </MotionConfig>
    </MainLayout>
  )
}

export default Addpage
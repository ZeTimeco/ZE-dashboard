'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'
import Calculation_criteria from './Calculation_criteria'
import Providing_home_services from './Providing_home_services'
import Instant_Fee_Simulator_Calculator from './Instant_Fee_Simulator_Calculator'

function Home_Delivery_FeesPage() {
  const {t} = useTranslation()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <header>
          <h1>{t('Home delivery fees and coverage area')}</h1>
          <h5 className='text-sm font-normal'>
            <span className='text-[#4B5565]'>{t('Pricing Structure for External Services: Distance-Based Calculation')}</span> {' '}
            <span className='text-primary'>لـ فرع برج المملكة الرئيسي</span>
          </h5>
        </header>

        <main className='my-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 '>
            <Calculation_criteria />
            <Providing_home_services />
          </div>
          <Instant_Fee_Simulator_Calculator />

          <div className='flex flex-col md:flex-row gap-2'>
            <p className='border border-primary text-sm bg-[#FDF7E8] text-primary w-full min-h-14 py-2 rounded-3px flex items-center px-4 my-2 md:my-4 '>
              {t('Home service requests are available to customers only on active days and within the delivery time slots specified below.')}
            </p>

            <p className='border border-[#5978DD] text-sm bg-[#ECF1FF] text-[#5978DD] w-full min-h-14 py-2 rounded-3px flex items-center px-4 my-2 md:my-4 '>
              {t('Aligning in-home service days with salon operating hours')}
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className='bg-primary text-white w-full md:w-[30%] h-14 rounded-3px my-4 cursor-pointer shadow-xs hover:shadow-md transition-all duration-200'
          >
            {t('Save delivery settings and fees')}
          </motion.button>

        </main>
      </motion.div>
    </MotionConfig>
  )
}

export default Home_Delivery_FeesPage
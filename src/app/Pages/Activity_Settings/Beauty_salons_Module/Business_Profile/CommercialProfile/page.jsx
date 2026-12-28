'use client'
import React from 'react'
import { motion, MotionConfig } from 'framer-motion'
import Content from './Content'
import { useTranslation } from 'react-i18next'

function CommercialProfilePage() {
  const {t} = useTranslation()
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <Content /> 

        {/* btn */}
        <div className='my-4 w-full md:w-[30%]'>
          <motion.button
            type="button"
            whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className='bg-primary text-white font-medium h-14 w-full cursor-pointer rounded-3px shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-center'
          >
            {t('Save business profile data')}
          </motion.button>
        </div>
      </motion.div>
    </MotionConfig>
  )
}

export default CommercialProfilePage
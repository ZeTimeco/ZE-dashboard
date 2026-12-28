"use client"
import { Dialog } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'
import Content from './Content'

function AddPage({open , setOpen}) {
  const {t} = useTranslation()
  return (
    <MotionConfig reducedMotion="user">
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{ className: "rerquest-dialog" }}
      >
        {/* Close Button */}
        <section className="px-6 mt-6 flex justify-end">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06, backgroundColor: '#F8FAFC' }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            onClick={() => { setOpen(false) }}
            className="border border-[#CDD5DF] hover:border-[#9AA4B2] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer transition-colors duration-200"
          >
            <img src="/images/icons/xx.svg" alt="" className="w-6 h-6 transition-transform duration-200" />
          </motion.button>
        </section>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className='px-6'
        >
          <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new salon branch')}</h1>
          <h3 className='text-[#939393] text-base font-normal'>
            {t('Registering a new operational branch location and appointing a branch manager')}
          </h3>
        </motion.header>

        <div className="border border-[#E3E8EF] my-4" />


        <div className='px-6'>
          <Content/>

          {/* btn */}
          <section className='flex gap-4 w-full my-4 '>
            <motion.button
              type="button"
              whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className='w-full h-14 bg-primary text-white text-base font-medium rounded-3px shadow-xs hover:shadow-md transition-all cursor-pointer'
            >
              {t('Confirm project creation')}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.015, backgroundColor: '#F9FAFB' }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              onClick={()=>setOpen(false)}
              className='w-full h-14 border border-[#697586] text-[#697586] text-base font-medium rounded-3px transition-all cursor-pointer'
            >
              {t('cancel')}
            </motion.button>
            
          </section>

        </div>
      </Dialog>
    </MotionConfig>
  )
}

export default AddPage
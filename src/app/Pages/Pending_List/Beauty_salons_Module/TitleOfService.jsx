'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import AddPage from './Add/page'

function TitleOfService({getQueuepreview}) {
  const {t} = useTranslation()

  const [open ,setOpen] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className='flex justify-between'
      >
        <div className='flex gap-4'>
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className='relative w-fit h-14 bg-primary text-white rounded-3px flex items-center p-2.5 shadow-xs'
          >
            <span>مالك</span>
            <span
              className={`absolute -bottom-1 -end-2 w-3.5 h-3.5 rounded-full border-2 border-white bg-amber-400 transition-colors duration-200`}
              title='ddd'
            />
          </motion.div>
          <div>
            <h1 className='text-[#364152] text-xl font-bold'>{t('waiting list')}</h1>
            <h3 className='text-[#4B5565] text-lg font-normal'>2 {t("Customers are currently waiting for service.")}</h3>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02, filter: 'brightness(1.05)' }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 24 }}
          onClick={()=>setOpen(true)}
          className='w-[15%] h-14 bg-primary text-white rounded-3px cursor-pointer shadow-xs hover:shadow-md transition-all duration-200'
        >
          {t('Add wait')}
        </motion.button>
      </motion.div>

      <AddPage open={open} setOpen={setOpen} getQueuepreview={getQueuepreview} />
    </>
  )
}

export default TitleOfService

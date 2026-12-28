
"use client"
import { styled, Switch } from '@mui/material';
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'

function Package_and_OptionsPage() {
  const {t} = useTranslation()

  const GreenSwitch = styled((props) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
    ))(({ theme }) => ({
      width: 53,
      height: 24,
      padding: 0,
      '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 3,
        transitionDuration: '500ms',
        '&.Mui-checked': {
          transform: 'translateX(31px)', 
          color: '#fff',
          '& + .MuiSwitch-track': {
            backgroundColor: '#10B981',
            opacity: 1,
            border: 0,
          },
          '&.Mui-disabled + .MuiSwitch-track': {
            opacity: 0.5,
          },
        },
        '&.Mui-focusVisible .MuiSwitch-thumb': {
          color: '#33cf4d',
          border: '6px solid #fff',
        },
        '&.Mui-disabled .MuiSwitch-thumb': {
          color: theme.palette.grey[100],
        },
      },
      '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 18,
        height: 18,
      },
      '& .MuiSwitch-track': {
        borderRadius: 24 / 2,
        backgroundColor: '#E9E9EA',
        opacity: 1,
        transition: theme.transitions.create(['background-color'], {
          duration: 500,
        }),
      },
  }));

  return (
    <MotionConfig reducedMotion="user">
      <main className='mt-4 flex flex-col gap-4'>
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          whileHover={{ y: -2, boxShadow: '0 8px 20px rgba(0, 0, 0, 0.04)' }}
          className='bg-[#EDEDED] py-3 px-4 rounded-3px flex flex-col gap-2 transition-shadow duration-200'
        >

          <div className='flex justify-between'>
            <p className='flex gap-1 '>
              <span className='flex items-center'><img src="/images/icons/tag.svg" alt="" className='w-5 h-5' /></span>
              <span className='text-[#364152] text-lg font-medium'>{t('Golden Business Package')}</span>
            </p>
            <p className='w-fit px-2 py-1 border border-[#34C759] bg-[#E8FFEE] text-[#34C759] text-xs font-normal rounded-full transition-transform duration-150 hover:scale-105'>
              {t('active')}
            </p>
          </div>
          
          <div className='flex justify-between'>
            <h1 className='text-[#171202] text-base font-normal'>{t('Branch consumption')} : </h1>
            <p className='text-primary text-base font-normal'>
              <span>2</span> {" "} <span>{t('from')}</span> {" "}
              <span>5</span> {" "} <span>{t('branches')}</span>
            </p>
          </div>

          <div className='flex justify-between'>
            <h1 className='text-[#171202] text-base font-normal'>{t('Staff capacity')} : </h1>
            <p className='text-primary text-base font-normal'>
              <span>2</span> {" "} <span>{t('from')}</span> {" "}
              <span>5</span> {" "} <span>{t('employees')}</span>
            </p>
          </div>

          <h3 className='text-[#697586] text-base font-normal'>
            <span>{t('Renewed on')}</span>
            <span>11/2/2202</span>
          </h3>


        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut', delay: 0.06 }}
          className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] bg-white p-4 rounded-3px transition-shadow duration-200 hover:shadow-[0_4px_14px_0_rgba(0,0,0,0.08)]'
        >

          <header>
              <h1 className='text-[#364152] text-base font-medium'>{t('Rules and regulations for immediate operation')}</h1>
          </header>

          {/*  */}
          <div className='flex justify-between mt-3'>
            <div>
              <h1 className='text-[#364152] text-base font-normal'>{t('Automatic booking confirmation')}</h1>
              <p className='text-[#939393] text-sm font-normal'>{t('Immediate and direct acceptance without waiting for manual confirmation')}</p>
            </div>

            <div className='flex items-center'>
              <GreenSwitch />
            </div>
          </div>

          <div className="border border-[#E3E8EF] my-4" />

          {/*  */}
          <div className='flex justify-between mt-3'>
            <div>
              <h1 className='text-[#EF4444] text-base font-normal'>{t('Temporary emergency closure of the branch')}</h1>
              <p className='text-[#939393] text-sm font-normal'>{t('New booking requests are temporarily suspended.')}</p>
            </div>

            <div className='flex items-center'>
              <GreenSwitch />
            </div>
          </div>

        </motion.section>

      </main>
      
    </MotionConfig>
  )
}

export default Package_and_OptionsPage
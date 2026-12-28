'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { styled, Switch } from '@mui/material'

function SwitchForm() {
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

  const [isActive, setIsActive] = useState(true)


  return (
    <main className='grid grid-cols-1 md:grid-cols-2 gap-4'>
      <section className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] hover:shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] bg-white p-3 rounded-3px flex justify-between transition-shadow duration-200'>
        <div>
          <h3 className='text-[#364152] text-sm font-medium'>{t('Enabling the provision of home-based services')}</h3>
          <h6 className='text-[#939393] text-xs font-normal'>{t('Qualified for VIP at-home beauty appointments')}</h6>
        </div>
        <div className='flex items-center'>
          <GreenSwitch/>
        </div>

      </section>

      <section className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] hover:shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] bg-white p-3 rounded-3px flex justify-between transition-shadow duration-200'>
        <div className='flex items-center'>
          <h3 className='text-[#364152] text-sm font-medium'>
            {isActive ? t('active') : t('inactive')}
          </h3>
        </div>

        <div className='flex items-center'>
          <GreenSwitch
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
        </div>
      </section>
    </main>
  )
}

export default SwitchForm
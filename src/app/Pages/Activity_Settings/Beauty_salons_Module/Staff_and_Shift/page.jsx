'use client'
import React from 'react'
import { useTranslation } from 'react-i18next'
import Filter from './Filter'
import Cards from './Cards'

function Staff_and_ShiftPage() {
  const {t} = useTranslation()
  return (
    <>
      <h6 className='text-[#4B5565] text-lg font-normal'>{t('Working hours, shifts, field duty')}(5 {t('employees')})</h6>
      
      <Filter/>
      <Cards />
      
    </>
  )
}

export default Staff_and_ShiftPage
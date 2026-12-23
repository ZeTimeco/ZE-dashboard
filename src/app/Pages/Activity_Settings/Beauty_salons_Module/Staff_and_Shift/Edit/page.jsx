'use client'
import React from 'react'
import Image from './Image'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import { useTranslation } from 'react-i18next'
import Form from './Form'
import Day_Time from './Day_Time'
import SwitchForm from './SwitchForm'

function Editpage() {
  const {t} = useTranslation()
  return (
    <MainLayout>
      
      <header className='flex flex-col gap-px'>
        <h1 className='text-[#364152] text-xl font-medium'>{t('Edit employee file')}</h1>
        <h3 className='text-[#4B5565] text-lg font-normal'>{t('Update job title, assigned branch, and eligibility for home-based services')}</h3>
      </header>

      <div className='my-6 border border-[#E6E6E6] p-8 rounded-3px flex flex-col gap-4'>
        <Image/>
        <Form/>
        <Day_Time/>
        <SwitchForm/>


        {/* btn */}
        <section className='flex justify-between gap-4 w-full my-4 '>
          <button className='w-[20%] h-14  border border-[#697586] text-[#697586] text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
            {t('cancel')}
          </button>

          <button className='w-[20%] h-14 bg-primary text-white text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
            {t('Save changes')}
          </button>
        </section>
      </div>
      
    </MainLayout>
  )
}

export default Editpage
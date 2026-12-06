'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React from 'react'
import TitleOfServices from './TitleOfServices/page'
import BoxPage from './Box/page'
import Customer_CardsPage from './Customer_Cards/page'
import Rapid_operational_proceduresPage from './Rapid_operational_procedures/page'
import Recent_activityPage from './Recent_activity/page'

function Beauty_salonsPage() {
  return (
    <MainLayout>
      <div className='flex flex-col gap-6'>
        <TitleOfServices />
        <BoxPage/>
        <Customer_CardsPage />
        <Rapid_operational_proceduresPage/>
        <Recent_activityPage />
      </div>
      
    </MainLayout>
  )
}

export default Beauty_salonsPage
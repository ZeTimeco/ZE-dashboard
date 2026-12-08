'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React from 'react'
import TitleOfService from './TitleOfService'
import Filter from './Filter'
import Card from './Card'

function Beauty_salonsPage() {
  return (
    <MainLayout>

      <div className='flex flex-col gap-6'>
        <TitleOfService />
        <Filter />
        <Card />
      </div>

    </MainLayout>
  )
}

export default Beauty_salonsPage
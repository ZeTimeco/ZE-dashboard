'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React from 'react'
import TitleOfService from './TitleOfService'
import Cards from './Cards'

function Beauty_salons_ModulePage() {
  return (
    <MainLayout>
      <>
        <TitleOfService />
        <Cards />
      </>
    </MainLayout>
  )
}

export default Beauty_salons_ModulePage
'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React from 'react'
import { MotionConfig } from 'framer-motion'
import TitleOfService from './TitleOfService'
import Cards from './Cards'

function Beauty_salons_ModulePage() {
  return (
    <MainLayout>
      <MotionConfig reducedMotion="user">
        <TitleOfService />
        <Cards />
      </MotionConfig>
    </MainLayout>
  )
}

export default Beauty_salons_ModulePage

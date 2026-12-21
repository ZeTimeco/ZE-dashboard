'use client'
import React from 'react'
import TotalIncome from './TotalIncome'
import Boxes from './Boxes'
import Percentage from './Percentage'

function Reports_and_FinancialPage() {
  return (
    <div className='flex flex-col gap-4 mb-6'>
      <TotalIncome />
      <Boxes />
      <Percentage/>
      
    </div>
  )
}

export default Reports_and_FinancialPage
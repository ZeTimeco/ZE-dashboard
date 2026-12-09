'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useState } from 'react'
import TitleOfService from './TitleOfService'
import Filter from './Filter'
import Card from './Card'
import AddPage from './Add/page'

function Beauty_salonsPage() {
  const [openAdd , setOpenAdd] = useState(false)
  return (
    <MainLayout>

      <div className='flex flex-col gap-6'>
        <TitleOfService setOpenAdd={setOpenAdd} />
        <Filter />
        <Card />
      </div>


      <AddPage open={openAdd} setOpen={setOpenAdd}/>

    </MainLayout>
  )
}

export default Beauty_salonsPage
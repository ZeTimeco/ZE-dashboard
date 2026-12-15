'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useEffect, useState } from 'react'
import TitleOfService from './TitleOfService'
import Filter from './Filter'
import Card from './Card'
import AddPage from './Add/page'
import { useDispatch, useSelector } from 'react-redux'
import { getSericesSalonThunk } from '@/redux/slice/Services/ServicesSlice'

function Beauty_salonsPage() {
  const [openAdd , setOpenAdd] = useState(false)

  const dispatch = useDispatch()
  const {getSericesSalon} = useSelector((state)=>state.services)
  useEffect(()=>{
    dispatch(getSericesSalonThunk())
  },[dispatch])

  console.log(getSericesSalon);
  return (
    <MainLayout>

      <div className='flex flex-col gap-6'>
        <TitleOfService setOpenAdd={setOpenAdd} />
        <Filter getSericesSalon={getSericesSalon}/>
        <Card getSericesSalon={getSericesSalon}/>
      </div>


      <AddPage open={openAdd} setOpen={setOpenAdd}/>

    </MainLayout>
  )
}

export default Beauty_salonsPage
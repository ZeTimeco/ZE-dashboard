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
  const [filters, setFilters] = useState({
    category_id: null,
    audience: '',
    search: '',
    salon_id: '',
  })

  const dispatch = useDispatch()
  const {getSericesSalon, loading} = useSelector((state)=>state.services)
  useEffect(()=>{
    dispatch(getSericesSalonThunk(filters))
  },[dispatch, filters])

  return (
    <MainLayout>

      <div className='flex flex-col gap-6'>
        <TitleOfService setOpenAdd={setOpenAdd} />
        <Filter getSericesSalon={getSericesSalon} filters={filters} setFilters={setFilters}/>
        <Card getSericesSalon={getSericesSalon} loading={loading}/>
      </div>


      <AddPage open={openAdd} setOpen={setOpenAdd}/>

    </MainLayout>
  )
}

export default Beauty_salonsPage
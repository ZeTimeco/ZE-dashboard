'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useEffect } from 'react'
import TitleOfServices from './TitleOfServices/page'
import BoxPage from './Box/page'
import Customer_CardsPage from './Customer_Cards/page'
import Rapid_operational_proceduresPage from './Rapid_operational_procedures/page'
import Recent_activityPage from './Recent_activity/page'
import { useDispatch, useSelector } from 'react-redux'
import { getActivityThunk, getDashboardThunk } from '@/redux/slice/Home/HomeSlice'

function Beauty_salonsPage() {

  const dispatch = useDispatch()
  const {getDashboard , getActivity} = useSelector((state)=>state.Home)
  useEffect(()=>{
    dispatch(getDashboardThunk())
    dispatch(getActivityThunk())
  },[dispatch])

  console.log('getActivity' , getActivity);

  return (
    <MainLayout>
      <div className='flex flex-col gap-6'>
        <TitleOfServices getDashboard={getDashboard}/>
        <BoxPage getDashboard={getDashboard}/>
        <Customer_CardsPage getDashboard={getDashboard}/>
        <Rapid_operational_proceduresPage/>
        <Recent_activityPage getActivity={getActivity} />
      </div>
      
    </MainLayout>
  )
}

export default Beauty_salonsPage
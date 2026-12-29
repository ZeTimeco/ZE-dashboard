'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useCallback, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import TitleOfService from './TitleOfService'
import Cards from './Cards'
import { useDispatch, useSelector } from 'react-redux'
import { getQueuepreviewThunk, getWalkQueueThunk, moveDirectionThunk } from '@/redux/slice/Pending_List/Pending_ListSlice'

function Beauty_salons_ModulePage() {
  const dispatch = useDispatch()
  const {getWalkQueue , getQueuepreview} = useSelector((state)=>state.PendingList)
  useEffect(()=>{
    dispatch(getWalkQueueThunk())
    dispatch(getQueuepreviewThunk())
  },[dispatch])
  
  const handleMove = useCallback(async (id, direction) => {
    try {
      await dispatch(moveDirectionThunk({ id, direction })).unwrap()
      await dispatch(getWalkQueueThunk())
    } catch (error) {
      console.error('Error moving queue item:', error)
    }
  }, [dispatch])

  return (
    <MainLayout>
      <MotionConfig reducedMotion="user">
        <TitleOfService getQueuepreview={getQueuepreview} />
        <Cards getWalkQueue={getWalkQueue} onMove={handleMove}/>
      </MotionConfig>
    </MainLayout>
  )
}

export default Beauty_salons_ModulePage

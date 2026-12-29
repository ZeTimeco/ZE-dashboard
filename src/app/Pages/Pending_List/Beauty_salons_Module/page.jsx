'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useCallback, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import TitleOfService from './TitleOfService'
import Cards from './Cards'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'
import { customerCallThunk, getQueuepreviewThunk, getWalkQueueThunk, moveDirectionThunk, startServeThunk } from '@/redux/slice/Pending_List/Pending_ListSlice'

function Beauty_salons_ModulePage() {
  const { t } = useTranslation()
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

  const handleCall = useCallback(async (id) => {
    try {
      const res = await dispatch(customerCallThunk({ id })).unwrap()
      toast.success(res?.message || t('Customer called successfully'))
      await dispatch(getWalkQueueThunk())
    } catch (error) {
      toast.error(error?.message || t('Something went wrong'))
      console.error('Error calling customer:', error)
    }
  }, [dispatch, t])

  const handleServe = useCallback(async (id) => {
    try {
      const res = await dispatch(startServeThunk({ id })).unwrap()
      toast.success(res?.message || t('Service started successfully'))
      await dispatch(getWalkQueueThunk())
      await dispatch(getQueuepreviewThunk())
    } catch (error) {
      toast.error(error?.message || t('Something went wrong'))
      console.error('Error starting service:', error)
    }
  }, [dispatch, t])

  return (
    <MainLayout>
      <MotionConfig reducedMotion="user">
        <TitleOfService getQueuepreview={getQueuepreview} />
        <Cards getWalkQueue={getWalkQueue} onMove={handleMove} onCall={handleCall} onServe={handleServe}/>
      </MotionConfig>
    </MainLayout>
  )
}

export default Beauty_salons_ModulePage

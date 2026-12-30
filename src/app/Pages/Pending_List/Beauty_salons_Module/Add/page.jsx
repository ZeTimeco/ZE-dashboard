'use client'
import { Dialog } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'
import Content from './Content';
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { addWalkQueueThunk, getQueuepreviewThunk, getWalkQueueThunk, getWalkServicesThunk } from '@/redux/slice/Pending_List/Pending_ListSlice'
import { getDashboardThunk } from '@/redux/slice/Home/HomeSlice'

function AddPage({open , setOpen ,getQueuepreview}) {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const {getWalkServices} = useSelector((state)=>state.PendingList)
  const {getDashboard} = useSelector((state)=>state.Home)

  const [formData , setFormData] = useState({
    branch_id: getDashboard?.current_branch?.id || '',
    customer_name:'',
    customer_phone:'',
    service_name_ar:'',
  })

  useEffect(()=>{
    dispatch(getWalkServicesThunk())
    if (!getDashboard) {
      dispatch(getDashboardThunk())
    }
  },[dispatch, getDashboard])

  useEffect(() => {
    const branchId = getDashboard?.current_branch?.id
    if (branchId) {
      setFormData((prev) => ({ ...prev, branch_id: branchId }))
    }
  }, [getDashboard])

  const handleSave = async () =>  {
    try {
      const res = await dispatch(addWalkQueueThunk(formData)).unwrap()
      toast.success(res?.message || t('Added to waiting list successfully'))
      await dispatch(getWalkQueueThunk())
      await dispatch(getQueuepreviewThunk())
      setFormData({
        branch_id: getDashboard?.current_branch?.id || '',
        customer_name: '',
        customer_phone: '',
        service_name_ar: '',
      })
      setOpen(false)
    } catch (error) {
      toast.error(error?.message || t('Something went wrong'))
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{ className: "rerquest-dialog" }}
      >
        {/* Close Button */}
        <section className="px-6 mt-6 flex justify-end">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06, backgroundColor: '#F8FAFC' }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            onClick={() => { setOpen(false) }}
            className="border border-[#CDD5DF] hover:border-[#9AA4B2] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer transition-colors duration-200"
          >
            <img src="/images/icons/xx.svg" alt="" className="w-6 h-6 transition-transform duration-200" />
          </motion.button>
        </section>

        {/* Header */}
        {/* <header
          className='px-6'
        >
          <h1 className='text-[#364152] text-xl font-medium'>{t('Adding a new service')}</h1>
          <h3 className='text-[#939393] text-base font-normal'>
            {t('Choose a service approved from the unified Zetem services directory.')}
          </h3>
        </header> */}

        <div className="border border-[#E3E8EF] my-4" />

        <div className='px-6'>
          <Content getWalkServices={getWalkServices} formData={formData} setFormData={setFormData}/>

          {/* note */}
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className='border border-[#D3D3D3] bg-[#EEF2F6] p-4 rounded-3px transition-shadow duration-200 hover:shadow-xs'
          >
            <h1 className='text-primary text-base font-normal'>{t('Role preview')}</h1>
            <div className='flex justify-between'>
              <p className='text-[#4E4E4E] text-sm font-normal'>
                <span>{t('Attributive arrangement')} : </span>
                <span>#{getQueuepreview?.position}</span>
              </p>

              <p className='text-[#4E4E4E] text-sm font-normal'>
                <span>{t('Expected wait')} : </span>
                <span>{getQueuepreview?.expected_wait_minutes} {t('minute')}</span>
              </p>
            </div>
          </motion.section>

          {/* btn */}
          <motion.button
            type="button"
            onClick={handleSave}
            whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className='bg-primary text-white w-full h-14 rounded-3px my-4 cursor-pointer shadow-xs hover:shadow-md transition-all duration-200'
          >
            {t('Enter the waiting list')}
          </motion.button>
        </div>
      </Dialog>
    </MotionConfig>
  )
}

export default AddPage

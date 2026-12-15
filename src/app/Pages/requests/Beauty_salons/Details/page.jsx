"use client"
import { Dialog } from '@mui/material'
import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import BasicInfoPage from './BasicInfo/page'
import CustomerPage from './Customer/page'
import AddressPage from './Address/page'
import ServicesPage from './Services/page'
import PaymentDetailsPage from './PaymentDetails/page'
import { useDispatch, useSelector } from 'react-redux'
import { getBookingDetailsThunk } from '@/redux/slice/Requests/RequestsSlice'

function DetailsPage({open , setOpen , id}) {
  const {t} = useTranslation()
  const dispatch =useDispatch()
  const {getBookingDetails} = useSelector((state)=>state.requests)

  useEffect(()=>{
    if(id){
      dispatch(getBookingDetailsThunk(id))
    }
  },[dispatch , id])
  
    console.log('getBookingDetails' , getBookingDetails);

  return (
    <>
      <Dialog
        open={open}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        PaperProps={{ className: "rerquest-dialog" }}
      >
        {/* Close Button */}
        <section className="px-6 mt-6 flex justify-end">
          <button
            onClick={() => { setOpen(false) }}
            className="border border-[#CDD5DF] w-12 h-12 rounded-[100px] flex justify-center items-center cursor-pointer transition-colors duration-200"
          >
            <img src="/images/icons/xx.svg" alt="" className="w-6 h-6" />
          </button>
        </section>

        <div className='flex justify-end  my-4  px-6'>
          <button
            className='flex items-center gap-2 border border-primary rounded-3px px-4 py-2.5 cursor-pointer transition-colors duration-200'
          >
            <img src="/images/icons/Activity log.svg" className="w-6 h-6" alt="" />
            <p className='text-primary text-base font-medium'>{t('Activity log')}</p>
          </button>
        </div>

        <div className="border border-[#E3E8EF] mb-4" />
      
        <div className='flex flex-col gap-4  px-6 mb-4'>

          <BasicInfoPage       getBookingDetails={getBookingDetails}/>
          <CustomerPage        getBookingDetails={getBookingDetails}/>
          <ServicesPage        getBookingDetails={getBookingDetails}/>
          <AddressPage         getBookingDetails={getBookingDetails}/>
          <PaymentDetailsPage  getBookingDetails={getBookingDetails}/>



          <section  className='flex gap-3 w-[60%]' >
            <button 
              className='bg-primary text-white font-medium h-14 w-full cursor-pointer rounded-3px transition-colors duration-200 flex items-center justify-center'
            >
              {t('approval')}
            </button>
            <button 
              className='border border-[#B42318] text-[#B42318] font-medium h-14 w-full cursor-pointer rounded-3px transition-colors duration-200 flex items-center justify-center'
            >
              {t('to reject')}
            </button>
          </section>

          

        </div>


      </Dialog>
      
    </>
  )
}

export default DetailsPage
'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { acceptBookingThunk, getActivityThunk, getDashboardThunk, rejectBookingThunk } from '@/redux/slice/Home/HomeSlice';

function Customer_CardsPage({getDashboard}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [acceptingId, setAcceptingId] = useState(null);
  const [rejectId, setRejectId] = useState(null);


  const handleAccept = async (id) => {
    if (!id || acceptingId) return;
    setAcceptingId(id);
    try {
      await dispatch(acceptBookingThunk(id)).unwrap();
      toast.success(t('Booking accepted successfully'));
      await dispatch(getDashboardThunk());
      dispatch(getActivityThunk());
    } catch (error) {
      toast.error(error?.message || t('Something went wrong'));
    } finally {
      setAcceptingId(null);
    }
  };

    const handleReject = async (id) => {
    if (!id || rejectId) return;
    setAcceptingId(id);
    try {
      await dispatch(rejectBookingThunk(id)).unwrap();
      toast.success(t('Booking rejected successfully'));
      await dispatch(getDashboardThunk());
      dispatch(getActivityThunk());
    } catch (error) {
      toast.error(error?.message || t('Something went wrong'));
    } finally {
      setAcceptingId(null);
    }
  };

  return (
    <>
    {(getDashboard?.pending_confirmations?.length ?? 0) === 0 ? null : (
      <>
      <h1 className='text-[#364152] text-lg font-bold'>{t('Pending customer confirmations')}</h1>
      
      <main className='grid grid-cols-2 gap-6'>
        {getDashboard?.pending_confirmations?.map((conf)=>(
          <section key={conf?.booking_id} className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] p-3 rounded-3px'>
            <div className='flex justify-between'>
              <div>
                <h1>{conf?.customer_name}</h1>
                <h3 className='text-[#939393]'>{conf?.service_name} {conf?.start_time}</h3>
              </div>
              
              <p className='flex gap-1 items-center border border-[#F79009] bg-[#FFFAEB] rounded-full px-2 w-fit h-10   text-[#DC6803] '>
                <span>
                  <img src="/images/icons/clock-orange.svg" alt="" />
                </span>
                <span>
                  {conf?.time_remaining_minutes} دقيقة متبقية للقبول
                </span>
              </p>

            
            </div>
              {/* btn */}
              <div className='flex gap-6 w-full mt-6'>
                <button
                  type="button"
                  disabled={Boolean(acceptingId)}
                  onClick={() => handleAccept(conf?.booking_id)}
                  className='bg-primary text-white rounded-3px px-4 py-2 w-[70%] h-14 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-300 ease-in-out
                  hover:scale-[1.02] hover:shadow-lg hover:brightness-110
                  active:scale-[0.97]'
                >
                  {t('Accept Booking')}
                </button>

                <button
                  onClick={()=>handleReject(conf.booking_id)}
                  className='border border-[#7F7F7F66] text-[#7F7F7F66] rounded-3px px-4 py-2 w-[30%] h-14 cursor-pointer
                  transition-all duration-300 ease-in-out
                  hover:bg-gray-100 hover:border-gray-400 hover:text-gray-600
                  hover:scale-[1.02]
                  active:scale-[0.97]'
                >
                  {t('cancel')}
                </button>
              </div>
            


            

          </section>
        ))}
        

      </main>
    </>
    )}
    </>
  )
}

export default Customer_CardsPage
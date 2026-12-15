"use client"
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import DetailsPage from './Details/page';

function Cards({ bookings = [], loading = false }) {
  const { t, i18n } = useTranslation();
  const isLtr =
    i18n.language?.startsWith('en') ||
    (typeof document !== 'undefined' &&
      document.documentElement.getAttribute('dir') === 'ltr');

  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleOpenDetails = (id) => {
    setSelectedId(id);
    setOpen(true);
  };

  const getStatusBadgeStyle = (booking) => {
    const tone = booking?.status_tone;
    const status = booking?.status;
    if (tone === 'warning' || status === 'pending') {
      return 'border-[#F79009] bg-[#FFFAEB] text-[#DC6803]';
    }
    if (tone === 'success' || status === 'completed') {
      return 'border-[#067647] bg-[#DCFAE6] text-[#067647]';
    }
    if (tone === 'danger' || status === 'cancelled' || status === 'rejected' || status === 'no_show') {
      return 'border-[#F97066] bg-[#FEE4E2] text-[#D92D20]';
    }
    if (tone === 'info' || status === 'confirmed' || status === 'arrived') {
      return 'border-[#518BFF] bg-[#EFF4FF] text-[#004EEB]';
    }
    return 'border-[#697586] bg-[#E3E8EF] text-[#4B5565]';
  };

  const btnStatus = (booking) => {
    const status = booking?.status;
    const actions = booking?.available_actions || [];

    if (status === 'pending') {
      return (
        <div className='w-full grid grid-cols-2 gap-4'>
          <button className='bg-primary text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('approval')}</button>
          <button className='bg-[#F25C05] text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('reject')}</button>
        </div>
      );
    }

    if (status === 'in_progress') {
      return (
        <div className='w-full grid grid-cols-2 gap-4'>
          <button className='bg-primary text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('Service completion')}</button>
          <button
            onClick={() => handleOpenDetails(booking?.id)}
            className='border border-[#7F7F7F66] text-[#7F7F7F66] text-sm font-medium h-10 rounded-3px cursor-pointer'
          >
            {t('the details')}
          </button>
        </div>
      );
    }

    if (status === 'confirmed' || status === 'arrived') {
      if (actions.includes('check_in')) {
        return (
          <div className='w-full grid grid-cols-2 gap-4'>
            <button className='bg-primary text-white text-sm font-medium h-10 rounded-3px cursor-pointer'>{t('Attendance check-in')}</button>
            <button
              onClick={() => handleOpenDetails(booking?.id)}
              className='border border-[#7F7F7F66] text-[#7F7F7F66] text-sm font-medium h-10 rounded-3px cursor-pointer'
            >
              {t('the details')}
            </button>
          </div>
        );
      }

      if (actions.includes('start')) {
        return (
          <div className='w-full flex gap-2'>
            <a
              href={booking?.customer_phone ? `https://wa.me/${booking.customer_phone}` : undefined}
              target="_blank"
              rel="noreferrer"
              className='border border-primary w-[10%] rounded-3px flex justify-center items-center cursor-pointer'
            >
              <img src="/images/icons/whatsappGreen.svg" alt="" />
            </a>
            <a
              href={booking?.customer_phone ? `tel:${booking.customer_phone}` : undefined}
              className='border border-primary w-[10%] rounded-3px flex justify-center items-center cursor-pointer'
            >
              <img src="/images/icons/call_yellow.svg" alt="" />
            </a>
            <button className='bg-primary text-white text-sm font-medium h-10 w-[60%] rounded-3px cursor-pointer'>{t('Start Service')}</button>
            <button className='border border-[#DDDDDD66] bg-[#FDFDFD] w-[10%] rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/arrow-up.svg" alt="" /></button>
            <button className='border border-[#DDDDDD66] bg-[#FDFDFD] w-[10%] rounded-3px flex justify-center items-center cursor-pointer'><img src="/images/icons/ArrowDown_gray.svg" alt="" /></button>
          </div>
        );
      }
    }

    return (
      <div className='w-full'>
        <button
          onClick={() => handleOpenDetails(booking?.id)}
          className='border border-[#7F7F7F66] text-[#7F7F7F66] text-sm font-medium w-full h-10 rounded-3px cursor-pointer'
        >
          {t('the details')}
        </button>
      </div>
    );
  };

  if (loading && bookings.length === 0) {
    return (
      <main className='grid grid-cols-2 gap-6'>
        <div className='col-span-2 text-center py-8 text-[#697586] text-sm'>
          {t('Loading...')}
        </div>
      </main>
    );
  }

  if (!loading && bookings.length === 0) {
    return (
      <main className='grid grid-cols-2 gap-6'>
        <div className='col-span-2 text-center py-8 text-[#697586] text-sm'>
          {t('No bookings found')}
        </div>
      </main>
    );
  }

  return (
    <>
      <main className='grid grid-cols-2 gap-6'>
        {bookings.map((booking) => (
          <section
            key={booking.id}
            className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] p-4 flex flex-col gap-2 bg-white rounded-3px'
          >
            <div className='flex justify-between'>
              <h1 className='text-[#364152] text-lg font-medium'>
                {booking?.customer_name}
              </h1>
              <p className={`w-fit px-4 py-1 rounded-full flex items-center border text-xs font-normal ${getStatusBadgeStyle(booking)}`}>
                {booking?.status_label || booking?.status}
              </p>
            </div>

            <p className='text-[#939393] text-base font-normal'>
              {booking?.service_names?.join('، ')}
              {booking?.stylist_name ? ` • ${booking.stylist_name}` : ''}
            </p>

            <div className='flex justify-between'>
              <p className='flex gap-1 items-center text-[#364152] text-base font-normal'>
                <span><img src="/images/icons/clock-orange.svg" alt="" /></span>
                <span>{booking?.start_time ? booking.start_time.slice(0, 5) : ''}</span>
                {booking?.duration_minutes ? (
                  <span>({booking.duration_minutes} {isLtr ? 'min' : 'دقيقة'})</span>
                ) : null}
              </p>

              <p className='text-primary text-lg font-bold'>
                {booking?.total_amount} {isLtr ? 'SAR' : 'ر.س'}
              </p>
            </div>

            {/* btn */}
            {btnStatus(booking)}
          </section>
        ))}
      </main>

      <DetailsPage open={open} setOpen={setOpen} id={selectedId} />
    </>
  )
}

export default Cards

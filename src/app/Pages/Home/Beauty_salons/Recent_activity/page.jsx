'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import DetailsPage from '@/app/Pages/requests/Beauty_salons/Details/page';

function Recent_activityPage({ getActivity }) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isLtr = i18n?.language?.startsWith('en');
  const [showAll, setShowAll] = useState(false);
  const [openDetails, setOpenDetails] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  const handleActivityClick = (item) => {
    const type = item?.target?.type;
    const targetId = item?.target?.id;

    if (type === 'booking' && targetId) {
      setSelectedBookingId(targetId);
      setOpenDetails(true);
    } else if (type === 'walk_in') {
      router.push('/Pages/Pending_List/Beauty_salons_Module');
    }
  };

  const activities = Array.isArray(getActivity) ? getActivity : getActivity?.activities || [];

  const visibleActivities = showAll ? activities : activities.slice(0, 5);

  return (
    <>
      <header className='flex justify-between'>
        <h1 className='text-[#364152] text-lg font-bold'>{t('Summary of recent activity')}</h1>
        {activities.length > 5 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className='text-primary text-lg font-medium cursor-pointer'
          >
            {showAll ? t('Show less') : t('View all')}
          </button>
        )}
      </header>

      <section className='flex flex-col gap-4 mb-5'>
        {visibleActivities.length === 0 ? (
          <div className='bg-[#FDF7E8] p-4 rounded-3px text-sm text-[#4B5565] text-center'>
            {t('No recent activity')}
          </div>
        ) : (
          visibleActivities.map((item, index) => {
            const title = isLtr
              ?  item?.title || item?.name_en 
              : item?.title || item?.title_ar;
            const description = isLtr
              ? item?.description_en || item?.description 
              : item?.description || item?.description_ar 

            return (
              <div
                key={item?.id ?? index}
                onClick={() => handleActivityClick(item)}
                className='bg-[#FDF7E8] flex items-center justify-between p-4 rounded-3px cursor-pointer'
              >
                <div className='flex flex-col gap-1'>
                  <h1 className='text-[#364152] text-base font-bold'>{title}</h1>
                  <p className='text-[#4B5565] text-sm font-medium'>{description}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleActivityClick(item);
                  }}
                  className='cursor-pointer'
                >
                  <img src="/images/icons/arrow_grey_left.svg" alt="" />
                </button>
              </div>
            );
          })
        )}
      </section>

      <DetailsPage open={openDetails} setOpen={setOpenDetails} id={selectedBookingId} />
    </>
  )
}

export default Recent_activityPage
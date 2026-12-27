import React from 'react'
import Time_and_Day2 from './Time_and_Day2'
import { useTranslation } from 'react-i18next'

function HomeBranchPage() {
  const {t} = useTranslation()
  return (
    <>
    <div className='flex gap-2'>
      <p className='border border-primary text-sm bg-[#FDF7E8] text-primary w-full h-14 rounded-3px flex items-center px-4 my-4 '>
        {t('Home service requests are available to customers only on active days and within the delivery time slots specified below.')}
      </p>

      <p className='border border-[#5978DD] text-sm bg-[#ECF1FF] text-[#5978DD] w-full h-14 rounded-3px flex items-center px-4 my-4 '>
        {t('Aligning in-home service days with salon operating hours')}
      </p>
    </div>
    <Time_and_Day2 />
      
    </>
  )
}

export default HomeBranchPage
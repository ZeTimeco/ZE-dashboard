"use client"
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: 'easeOut' },
  },
}

function Cards({getWalkQueue, onMove, onCall, onServe}) {
  const {t} = useTranslation()
  const [movingKey, setMovingKey] = useState(null)
  const [callingId, setCallingId] = useState(null)
  const [servingId, setServingId] = useState(null)

  const handleMoveClick = async (id, direction) => {
    if (!id || !onMove || movingKey) return
    setMovingKey(`${id}-${direction}`)
    try {
      await onMove(id, direction)
    } finally {
      setMovingKey(null)
    }
  }

  const handleCallClick = async (id) => {
    if (!id || !onCall || callingId) return
    setCallingId(id)
    try {
      await onCall(id)
    } finally {
      setCallingId(null)
    }
  }

  const handleServeClick = async (id) => {
    if (!id || !onServe || servingId) return
    setServingId(id)
    try {
      await onServe(id)
    } finally {
      setServingId(null)
    }
  }

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className='grid grid-cols-2 gap-6 mt-6'
    >
      {(getWalkQueue?.queue || []).map((queue, index, arr) => {
        const isFirst = index === 0
        const isLast = index === arr.length - 1
        return (
        <section key={queue?.queue_id} className='shadow-[0_0_4px_0_rgba(0,0,0,0.20)] hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)] border border-transparent hover:border-gray-200/70 p-4 rounded-3px bg-white transition-all duration-200'>
          <div className='flex justify-between '>
            <div className='flex gap-1 '>
              <p className='bg-primary w-10 h-10 rounded-full text-white flex justify-center items-center transition-transform duration-200 hover:scale-105'>#{queue?.queue_id}</p>
              <div className='flex flex-col gap-px'>
                <h1 className='text-[#364152] text-base font-medium'>{queue?.customer_name}</h1>
                <h3 className="text-[#939393] text-base font-normal">
                  {queue?.services?.map((service, index) => (
                    <span key={service?.id ?? index}>
                      {service?.name}
                      {index !== queue.services.length - 1 && " • "}
                    </span>
                  ))}
                  {queue?.services?.length > 0 && " • "}
                  {queue?.stylist_name}
                </h3>
              </div>
            </div>

            <div className=''>
              <p className='flex gap-1 items-center'>
                <span><img src="/images/icons/clock-yellow.svg" alt="" className="transition-transform duration-200 hover:scale-110" /></span>
                <span className="text-[#364152] text-xs font-normal">
                  {queue?.estimated_wait_minutes} {t('A minute of waiting')}
                </span>
              </p>

              <p className='text-[#939393] text-sm font-normal'>{t('Join at')} {queue?.joined_at} </p>
            </div>
          </div>

          <div className='border border-[#E3E8EF] h-px my-4'></div>

          {/* btn */}
          <div className='flex gap-2'>
            <div className='flex gap-2 w-[80%]'>
              <motion.button
                type="button"
                disabled={Boolean(callingId)}
                onClick={() => handleCallClick(queue?.queue_id ?? queue?.id)}
                whileHover={{ scale: 1.015, backgroundColor: '#FAF0D7' }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className='w-full border border-primary bg-[#FDF7E8] text-primary h-14 px-4 rounded-3px cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200'
              >
                {t('Calling the customer')}
              </motion.button>

              <motion.button
                type="button"
                disabled={Boolean(servingId)}
                onClick={() => handleServeClick(queue?.queue_id ?? queue?.id)}
                whileHover={{ scale: 1.015, filter: 'brightness(1.05)' }}
                whileTap={{ scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className='w-full bg-primary text-white h-14 px-4 rounded-3px cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-xs hover:shadow-md transition-all duration-200'
              >
                {t('Start Service')}
              </motion.button>
            </div>
            <div className='flex gap-2 w-[20%]'>
              <motion.button
                type="button"
                disabled={isFirst || Boolean(movingKey)}
                onClick={() => handleMoveClick(queue?.queue_id ?? queue?.id, 'up')}
                whileHover={isFirst ? undefined : { scale: 1.04, backgroundColor: '#F5F5F5' }}
                whileTap={isFirst ? undefined : { scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className={`border w-full rounded-3px flex justify-center items-center transition-colors duration-200 ${
                  isFirst
                    ? 'border-[#E3E8EF] bg-[#F1F5F9] opacity-40 cursor-not-allowed'
                    : 'border-[#DDDDDD66] hover:border-[#CDD5DF] bg-[#FDFDFD] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                <img src="/images/icons/arrow-up.svg" alt="" />
              </motion.button>
              <motion.button
                type="button"
                disabled={isLast || Boolean(movingKey)}
                onClick={() => handleMoveClick(queue?.queue_id ?? queue?.id, 'down')}
                whileHover={isLast ? undefined : { scale: 1.04, backgroundColor: '#F5F5F5' }}
                whileTap={isLast ? undefined : { scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className={`border w-full rounded-3px flex justify-center items-center transition-colors duration-200 ${
                  isLast
                    ? 'border-[#E3E8EF] bg-[#F1F5F9] opacity-40 cursor-not-allowed'
                    : 'border-[#DDDDDD66] hover:border-[#CDD5DF] bg-[#FDFDFD] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                <img src="/images/icons/ArrowDown_gray.svg" alt="" />
              </motion.button>
            </div>
          </div>
        </section>
        )
      })}
      
    </motion.main>
  )
}

export default Cards

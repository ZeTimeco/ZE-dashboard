'use client'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, MotionConfig } from 'framer-motion'

const PREVIEW_LENGTH = 96

const initialReviews = [
  {
    id: 1,
    name: 'شريف الكرامي',
    initial: 'ش',
    avatarClass: 'bg-[#2F6FED]',
    date: '21/8/2025',
    rating: '4.2',
    text: 'خدمة جيدة وتعامل محترم أصلحوا المشكلة بشكل جيد والسعر كان مناسب فقط أتمنى تحسين سرعة الإنجاز لكن بشكل عام تجربة إيجابية',
    reply: {
      date: '22/8/2025',
      text: 'شكراً لك أستاذ شريف على تقييمك وثقتك بنا. نسعد دائماً بخدمتك ونعمل جاهدين على تسريع وتيرة الإنجاز في زياراتك القادمة بإذن الله.',
    },
  },
  {
    id: 2,
    name: 'ماجد العطار',
    initial: 'م',
    avatarClass: 'bg-[#9AA4B2]',
    date: '21/8/2025',
    rating: '4.2',
    text: 'خدمة جيدة وتعامل محترم أصلحوا المشكلة بشكل جيد والسعر كان مناسب فقط أتمنى تحسين سرعة الإنجاز لكن بشكل عام تجربة إيجابية',
    reply: null,
  },
]

function RatingPage() {
  const { t } = useTranslation()
  const [reviews, setReviews] = useState(initialReviews)
  const [expanded, setExpanded] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [drafts, setDrafts] = useState({})

  const draftFor = (review) => drafts[review.id] ?? (editingId === review.id ? review.reply?.text || '' : '')

  const sendReply = (review) => {
    const text = (drafts[review.id] ?? '').trim()
    if (!text) return
    setReviews((prev) =>
      prev.map((item) =>
        item.id === review.id
          ? { ...item, reply: { date: item.reply?.date || '27/12/2026', text } }
          : item
      )
    )
    setEditingId(null)
    setDrafts((prev) => ({ ...prev, [review.id]: '' }))
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="flex flex-col">
      {reviews.map((review, index) => {
        const isLong = review.text.length > PREVIEW_LENGTH
        const isOpen = expanded[review.id]
        const shown = isOpen || !isLong ? review.text : `${review.text.slice(0, PREVIEW_LENGTH)} ..`
        const isEditing = editingId === review.id

        return (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut', delay: index * 0.05 }}
            className={`py-5 ${index > 0 ? 'border-t border-[#E8EDF3]' : ''}`}
          >
            <header className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-medium text-white ${review.avatarClass}`}>
                  {review.initial}
                </span>
                <div className="flex flex-col">
                  <h3 className="text-sm font-medium text-[#364152]">{review.name}</h3>
                  <p className="text-xs text-[#9AA4B2]">{review.date}</p>
                </div>
              </div>

              <p className="flex items-center gap-1 text-sm font-medium text-primary">
                <img src="/images/icons/star.svg" alt="" className="h-4 w-4" />
                <span>{review.rating}</span>
              </p>
            </header>

            <p className="mt-3 text-sm leading-7 text-[#4B5565]">
              {shown}
              {isLong && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => ({ ...prev, [review.id]: !isOpen }))}
                  className="text-primary cursor-pointer"
                >
                  {isOpen ? ` ${t('Show less')}` : ` ${t('Read more')}`}
                </button>
              )}
            </p>

            {review.reply && !isEditing && (
              <div className="mt-4 rounded-lg bg-[#F4F6F8] px-4 py-3">
                <div className="flex items-start justify-between gap-3">
                  <div className='flex gap-2'>
                    <p className=" bg-[#FCF4DF] w-fit px-3 py-2 rounded-3px text-sm font-medium text-primary">
                      {t('Owner reply')}
                    </p>
                    <p className="flex items-center text-xs text-[#9AA4B2]">{review.reply.date}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(review.id)
                      setDrafts((prev) => ({ ...prev, [review.id]: review.reply.text }))
                    }}
                    className="flex items-center gap-1 text-sm text-primary cursor-pointer"
                  >
                    <img src="/images/icons/EditYellow.svg" alt="" className="h-4 w-4" />
                    {t('Edit response')}
                  </button>
                </div>
                <p className="mt-3 text-sm leading-7 text-[#4B5565]">{review.reply.text}</p>
              </div>
            )}

            {(!review.reply || isEditing) && (
              <div className="mt-4 rounded-lg border border-[#E8EDF3] px-4 py-3">
                <p className="flex items-center gap-2 text-sm font-medium text-[#364152]">
                  <span className="h-2 w-2 rounded-full bg-[#F79009]" />
                  {t("Owner's response")}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <input
                    type="text"
                    value={draftFor(review)}
                    onChange={(event) => setDrafts((prev) => ({ ...prev, [review.id]: event.target.value }))}
                    onKeyDown={(event) => event.key === 'Enter' && sendReply(review)}
                    placeholder={t('Write your reply here', { name: review.name })}
                    className="h-11 flex-1 rounded-lg border border-[#E3E8EF] bg-white px-3 text-sm text-[#364152] outline-none placeholder:text-[#9AA4B2]"
                  />
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => sendReply(review)}
                      className="h-10 rounded-lg bg-primary px-5 text-sm text-white cursor-pointer hover:opacity-90 transition-all duration-200"
                    >
                      {t('send')}
                    </motion.button>
                  </div>
                </div>
              )}
          </motion.article>
        )
      })}
    </div>
    </MotionConfig>
  )
}

export default RatingPage

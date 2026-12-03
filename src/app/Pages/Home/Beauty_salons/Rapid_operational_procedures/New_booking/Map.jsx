'use client'
import React, { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import Dialog from '@mui/material/Dialog'
import { useTranslation } from 'react-i18next'
import 'leaflet/dist/leaflet.css'

const MapContainer = dynamic(
  () => import('react-leaflet').then((m) => m.MapContainer),
  { ssr: false }
)
const TileLayer = dynamic(
  () => import('react-leaflet').then((m) => m.TileLayer),
  { ssr: false }
)
const Marker = dynamic(
  () => import('react-leaflet').then((m) => m.Marker),
  { ssr: false }
)

const MapEvents = dynamic(
  () =>
    import('react-leaflet').then((m) => {
      const { useMapEvents, useMap } = m
      return function MapEventsInner({ onPick, centerPos }) {
        const map = useMap()
        useEffect(() => {
          if (centerPos) {
            map.setView([centerPos.lat, centerPos.lng], map.getZoom())
          }
        }, [centerPos, map])

        useMapEvents({
          click(e) {
            onPick({ lat: e.latlng.lat, lng: e.latlng.lng })
          },
        })
        return null
      }
    }),
  { ssr: false }
)

const PIN_SVG = `
<svg width="32" height="40" viewBox="0 0 30 38" fill="none" xmlns="http://www.w3.org/2000/svg"
  style="filter:drop-shadow(0 4px 10px rgba(198,152,21,0.45));display:block;">
  <path d="M15 0C6.716 0 0 6.716 0 15C0 23.284 15 38 15 38C15 38 30 23.284 30 15C30 6.716 23.284 0 15 0Z" fill="#C69815"/>
  <circle cx="15" cy="15" r="6" fill="white"/>
  <circle cx="15" cy="15" r="3" fill="#C69815"/>
</svg>
`

export default function Map({ open, onClose, onSelectAddress, initialPosition }) {
  const { t, i18n } = useTranslation()
  const isLtr =
    i18n.language?.startsWith('en') ||
    (typeof document !== 'undefined' &&
      document.documentElement.getAttribute('dir') === 'ltr')

  const defaultPos = {
    lat: Number(initialPosition?.lat) || 24.7136,
    lng: Number(initialPosition?.lng) || 46.6753,
  }

  const [pickedPos, setPickedPos] = useState(defaultPos)
  const [centerPos, setCenterPos] = useState(defaultPos)
  const [address, setAddress] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [loadingAddress, setLoadingAddress] = useState(false)
  const [leafletReady, setLeafletReady] = useState(false)
  const iconRef = useRef(null)

  useEffect(() => {
    import('leaflet').then((L) => {
      iconRef.current = L.divIcon({
        className: '',
        iconSize: [32, 40],
        iconAnchor: [16, 40],
        html: PIN_SVG,
      })
      setLeafletReady(true)
    })
  }, [])

  useEffect(() => {
    if (open && initialPosition?.lat && initialPosition?.lng) {
      const pos = {
        lat: Number(initialPosition.lat),
        lng: Number(initialPosition.lng),
      }
      setPickedPos(pos)
      setCenterPos(pos)
    }
  }, [open, initialPosition])

  const reverseGeocode = async (lat, lng) => {
    setLoadingAddress(true)
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=${isLtr ? 'en' : 'ar'}`
      )
      const data = await res.json()
      setAddress(data?.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`)
    } catch {
      setAddress(`${lat.toFixed(5)}, ${lng.toFixed(5)}`)
    } finally {
      setLoadingAddress(false)
    }
  }

  const handlePick = (pos) => {
    setPickedPos(pos)
    reverseGeocode(pos.lat, pos.lng)
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    setLoadingAddress(true)
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}&limit=1&accept-language=${isLtr ? 'en' : 'ar'}`
      )
      const results = await res.json()
      if (results?.length > 0) {
        const { lat, lon, display_name } = results[0]
        const newPos = { lat: parseFloat(lat), lng: parseFloat(lon) }
        setPickedPos(newPos)
        setCenterPos(newPos)
        setAddress(display_name)
      }
    } catch {
      // ignore search error
    } finally {
      setLoadingAddress(false)
    }
  }

  const handleConfirm = () => {
    const finalAddress =
      address || `${pickedPos.lat.toFixed(5)}, ${pickedPos.lng.toFixed(5)}`
    onSelectAddress({
      address: finalAddress,
      lat: pickedPos.lat,
      lng: pickedPos.lng,
    })
    onClose()
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: '8px', overflow: 'hidden' },
      }}
    >
      <div className="bg-white p-4 flex flex-col gap-3">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E3E8EF] pb-3">
          <div className="flex items-center gap-2">
            <img src="/images/icons/location.svg" alt="" className="w-5 h-5" />
            <h2 className="text-[#171202] text-lg font-medium">
              {t('Select customer address')}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#697586] hover:text-[#171202] text-xl leading-none cursor-pointer px-2"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('Search for an address...')}
            className="flex-1 border border-[#CDD5DF] rounded-3px px-3 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white text-sm rounded-3px cursor-pointer hover:opacity-90 transition-opacity"
          >
            {t('Search')}
          </button>
        </form>

        {/* Map */}
        <div className="w-full h-[380px] rounded-[4px] overflow-hidden border border-[#CDD5DF] relative">
          {open && leafletReady && (
            <MapContainer
              center={[pickedPos.lat, pickedPos.lng]}
              zoom={13}
              style={{ width: '100%', height: '100%' }}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapEvents onPick={handlePick} centerPos={centerPos} />
              {iconRef.current && (
                <Marker
                  position={[pickedPos.lat, pickedPos.lng]}
                  icon={iconRef.current}
                />
              )}
            </MapContainer>
          )}
        </div>

        {/* Selected address preview */}
        <div className="bg-[#F7F7F7] border border-[#E3E8EF] rounded-3px p-3 text-sm text-[#364152]">
          <span className="font-medium text-[#171202]">
            {t('Selected address')}:{' '}
          </span>
          {loadingAddress ? (
            <span className="text-[#697586]">{t('Loading...')}</span>
          ) : (
            <span>
              {address || `${pickedPos.lat.toFixed(5)}, ${pickedPos.lng.toFixed(5)}`}
            </span>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-[#CDD5DF] text-[#364152] rounded-3px text-sm cursor-pointer hover:bg-gray-50"
          >
            {t('cancel')}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-5 py-2.5 bg-primary text-white rounded-3px text-sm cursor-pointer hover:opacity-90"
          >
            {t('confirmation')}
          </button>
        </div>
      </div>
    </Dialog>
  )
}

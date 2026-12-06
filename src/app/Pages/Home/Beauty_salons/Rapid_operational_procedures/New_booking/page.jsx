'use client'
import MainLayout from '@/app/Components/MainLayout/MainLayout'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next';
import Map from './Map';
import dayjs from 'dayjs';
import TimeAndDate from './Dialog/TimeAndDate';
import { useRouter } from 'next/navigation';

function New_bookingPage() {
  const { t, i18n } = useTranslation('');
  const router = useRouter();
  const isLtr =i18n.language?.startsWith('en') || (typeof document !== 'undefined' && document.documentElement.getAttribute('dir') === 'ltr');

  const inputClassName ="w-5 h-5 appearance-none border border-gray-300 rounded-full bg-white cursor-pointer relative checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";

  const [open1, setOpen1] = useState(false);
  const [selected1, setSelected1] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const dropdownRef1 = useRef(null);
  const optionCustomer = ["1", "2"];


  const [open2, setOpen2] = useState(false);
  const [selected2, setSelected2] = useState(null);
  const [searchValue2, setSearchValue2] = useState("");
  const dropdownRef2 = useRef(null);
  const optionServices2 = ["1", "2"];

  const [open3, setOpen3] = useState(false);
  const [selected3, setSelected3] = useState(null);
  const [searchValue3, setSearchValue3] = useState("");
  const dropdownRef3 = useRef(null);
  const optionServices3 = ["cash", "online payment"];


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef1.current &&  !dropdownRef1.current.contains(event.target)) {setOpen1(false);}
      if (dropdownRef2.current &&  !dropdownRef2.current.contains(event.target)) {setOpen2(false);}
      if (dropdownRef3.current &&  !dropdownRef3.current.contains(event.target)) {setOpen3(false);}
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredOptions = optionCustomer.filter((opt) =>
    opt.toLowerCase().includes(searchValue1.toLowerCase())
  );

  const filteredOptions2 = optionServices2.filter((opt) =>
    opt.toLowerCase().includes(searchValue2.toLowerCase())
  );

  const filteredOptions3 = optionServices3.filter((opt) =>
    opt.toLowerCase().includes(searchValue3.toLowerCase())
  );

  const [selectedService, setSelectedService] = useState("");  
  const lang = '31.2357';
  const lat = '30.0444';

  const [mapOpen, setMapOpen] = useState(false);
  const [customerAddress, setCustomerAddress] = useState("");
  const [selectedCoords, setSelectedCoords] = useState(null);

  const [dateTimeOpen, setDateTimeOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [tempDate, setTempDate] = useState(dayjs());
  const [tempTime, setTempTime] = useState(dayjs());

  const handleOpenDateTime = () => {
    setTempDate(selectedDate || dayjs());
    setTempTime(selectedTime || dayjs());
    setDateTimeOpen(true);
  };

  const handleConfirmDateTime = () => {
    setSelectedDate(tempDate);
    setSelectedTime(tempTime);
    setDateTimeOpen(false);
  };

  const formattedDateTime =
    selectedDate || selectedTime
      ? [
          selectedDate ? selectedDate.format('YYYY-MM-DD') : '',
          selectedTime ? selectedTime.format('hh:mm A') : '',
        ]
          .filter(Boolean)
          .join(' - ')
      : '';

  const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
    const numLat1 = Number(lat1);
    const numLon1 = Number(lon1);
    const numLat2 = Number(lat2);
    const numLon2 = Number(lon2);
    if (lat1 === "" || lon1 === "" || lat2 === "" || lon2 === "" ||
      isNaN(numLat1) ||
      isNaN(numLon1) ||
      isNaN(numLat2) ||
      isNaN(numLon2)
    ) {
      return null;
    }
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(numLat2 - numLat1);
    const dLon = toRad(numLon2 - numLon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(numLat1)) *
        Math.cos(toRad(numLat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
    };

  const distanceKm = selectedCoords ? calculateDistanceKm(lat, lang, selectedCoords.lat, selectedCoords.lng) : null;
  const maxDistanceKm = 50;
  const progressPercent = distanceKm !== null ? Math.min((distanceKm / maxDistanceKm) * 100, 100) : 0;

  const [specialNotes, setSpecialNotes] = useState("");
  return (
    <MainLayout>
      <h1>{t('Create a service provider booking')}</h1>

      <main className="flex flex-col gap-6 mt-6">
        
        <section className='grid grid-cols-2 gap-6'>

          {/*The customer chose  */}
          <div ref={dropdownRef1} className="relative">
            <label className="text-[#28292A] text-sm font-medium block mb-2"> {t("The customer chose")} </label>

            <div className="relative flex items-center">

              <input
                type="text"
                placeholder={t("The customer chose")}
                value={searchValue1 || selected1 || ""}
                onClick={() => setOpen1(true)}
                onChange={(e) => {
                  setSearchValue1(e.target.value);
                  setOpen1(true);
                  setSelected1(null);
                }}
                className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
              />

              <span className="absolute left-3 cursor-pointer">
                {open1 ? (
                  <img src="/images/icons/ArrowUp.svg" alt="up" />
                ) : (
                  <img src="/images/icons/ArrowDown.svg" alt="down" />
                )}
              </span>

            </div>

            {open1 && (
              <ul className="absolute top-full left-0 w-full bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50 max-h-48 overflow-y-auto">

                {filteredOptions.length > 0 ? (
                  filteredOptions.map((opt) => (
                    <li
                      key={opt}
                      onClick={() => {
                        setSelected1(opt);
                        setSearchValue1("");
                        setOpen1(false);
                      }}
                      className="p-3 hover:bg-[#F5F5F5] cursor-pointer"
                    >
                      {opt}
                    </li>
                  ))
                ) : (
                  <li className="p-3 text-gray-400">
                    No results found
                  </li>
                )}

              </ul>
            )}

          </div>

          {/* service */}  
          <div className="flex items-end gap-6 w-full">
            <label className="flex items-center gap-2 border border-[#CDD5DF] w-1/2 h-14 px-4 rounded-3px cursor-pointer">
              <input
                type="radio"
                name="service"
                value="home"
                checked={selectedService === "home"}
                onChange={(e) => setSelectedService(e.target.value)}
                className={inputClassName}
              />
              <p className="text-lg text-[#364152] font-normal">
                {t("Home service")}
              </p>
            </label>

            <label className="flex items-center gap-2 border border-[#CDD5DF] w-1/2 h-14 px-4 rounded-3px cursor-pointer">
              <input
                type="radio"
                name="service"
                value="salon"
                checked={selectedService === "salon"}
                onChange={(e) => setSelectedService(e.target.value)}
                className={inputClassName}
              />
              <p className="text-lg text-[#364152] font-normal">
                {t("salon")}
              </p>
            </label>

          </div>

        </section>

        {/* address (home service)   */}
        {selectedService === "home" && (
          <section className="flex flex-col gap-3 border border-[#D8D8D8] bg-[#F7F7F7] p-3">
            <header className="flex items-center gap-1 ">
              <img src="/images/icons/location.svg" alt="" />
              <h1 className='text-[#171202] text-base font-medium'>{t('Customer address')}</h1>
            </header>  

            <div className='grid grid-cols-2 gap-4'>
              <input 
                type="text"
                readOnly
                value={customerAddress}
                onClick={() => setMapOpen(true)}
                className='border border-[#C8C8C8] bg-white p-3 rounded-3px outline-0 cursor-pointer' 
                placeholder={t('Enter customer address')} 
              />

              <div>

                <div className='flex justify-between'>
                  <header className="flex items-center gap-1 ">
                    <img src="/images/icons/delivery-truck-yellow.svg" alt="" />
                    <h1 className='text-[#171202] text-base font-normal'>{t('Travel distance from the salon')}</h1>
                  </header>
                  <p className='text-[#171202] text-base font-normal'>
                    {distanceKm !== null
                      ? `${distanceKm.toFixed(1)} ${isLtr ? 'km' : 'كم'}`
                      : `0 ${isLtr ? 'km' : 'كم'}`}
                  </p>
                </div>
                {/* progress bar */}
                <div className='w-full h-2.5 bg-[#E3E8EF] rounded-full overflow-hidden mt-2'>
                  <div
                    className='h-full bg-primary rounded-full transition-all duration-300'
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

              </div>
            </div> 

          </section>
        )}

        <section className='grid grid-cols-2 gap-6'>
          {/* date and time */}
          <div>
            <label className="text-[#28292A] text-sm font-medium block mb-2">
              {t("Select date and time")}
            </label>
            <div className="relative flex items-center">
              <input
                type="text"
                readOnly
                value={formattedDateTime}
                onClick={handleOpenDateTime}
                placeholder={t("Select date and time")}
                className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none cursor-pointer bg-white"
              />
              <span
                onClick={handleOpenDateTime}
                className="absolute left-3 cursor-pointer"
              >
                <img src="/images/icons/calendar-gray.svg" alt="calendar" className="w-5 h-5" />
              </span>
            </div>
          </div>

          {/* Choose the service */}
          <div ref={dropdownRef2} className="relative">
            <label className="text-[#28292A] text-sm font-medium block mb-2"> {t("Choose the service")} </label>

            <div className="relative flex items-center">

              <input
                type="text"
                placeholder={t("Choose the service")}
                value={searchValue2 || selected2 || ""}
                onClick={() => setOpen2(true)}
                onChange={(e) => {
                  setSearchValue2(e.target.value);
                  setOpen2(true);
                  setSelected2(null);
                }}
                className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
              />

              <span className="absolute left-3 cursor-pointer">
                {open2 ? (
                  <img src="/images/icons/ArrowUp.svg" alt="up" />
                ) : (
                  <img src="/images/icons/ArrowDown.svg" alt="down" />
                )}
              </span>

            </div>

            {open2 && (
              <ul className="absolute top-full left-0 w-full bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50 max-h-48 overflow-y-auto">

                {filteredOptions2.length > 0 ? (
                  filteredOptions2.map((opt) => (
                    <li
                      key={opt}
                      onClick={() => {
                        setSelected2(opt);
                        setSearchValue2("");
                        setOpen2(false);
                      }}
                      className="p-3 hover:bg-[#F5F5F5] cursor-pointer"
                    >
                      {opt}
                    </li>
                  ))
                ) : (
                  <li className="p-3 text-gray-400">
                    No results found
                  </li>
                )}

              </ul>
            )}

          </div>

        </section>

        
        <section className='grid grid-cols-2 gap-6'>

          {/* payment method */}
          <div ref={dropdownRef3} className="relative">
            <label className="text-[#28292A] text-sm font-medium block mb-2"> {t("payment method")} </label>

            <div className="relative flex items-center">

              <input
                type="text"
                placeholder={t("payment method")}
                value={searchValue3 || selected3 || ""}
                onClick={() => setOpen3(true)}
                onChange={(e) => {
                  setSearchValue3(e.target.value);
                  setOpen3(true);
                  setSelected3(null);
                }}
                className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
              />

              <span className="absolute left-3 cursor-pointer">
                {open3 ? (
                  <img src="/images/icons/ArrowUp.svg" alt="up" />
                ) : (
                  <img src="/images/icons/ArrowDown.svg" alt="down" />
                )}
              </span>

            </div>

            {open3 && (
              <ul className="absolute top-full left-0 w-full bg-white border border-[#CDD5DF] rounded-3px shadow-md z-50 max-h-48 overflow-y-auto">

                {filteredOptions3.length > 0 ? (
                  filteredOptions3.map((opt) => (
                    <li
                      key={opt}
                      onClick={() => {
                        setSelected3(opt);
                        setSearchValue3("");
                        setOpen3(false);
                      }}
                      className="p-3 hover:bg-[#F5F5F5] cursor-pointer"
                    >
                      {opt}
                    </li>
                  ))
                ) : (
                  <li className="p-3 text-gray-400">
                    No results found
                  </li>
                )}

              </ul>
            )}

          </div>

          {/* Special Notes/Instructions */}
          <div className="relative">
            <label className="text-[#28292A] text-sm font-medium block mb-2">
              {t("Special Notes/Instructions")}
            </label>
            <textarea
              placeholder={t("Special Notes/Instructions")}
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              className="w-full h-14 p-3 border border-[#CDD5DF] text-sm text-[#7d8d84] rounded-3px outline-none"
            />
          </div>

        </section>

        {/* note */}
        <section className=' bg-[#FDF7E8] p-3  rounded-3px' >
          <p className="text-primary text-lg font-medium">
            {t('Service provider booking: It is automatically confirmed upon creation.')}
          </p>
        </section>

        {/*  */}
        <section className='border border-[#E6E6E6] p-4 rounded-3px'>
          <div className='flex justify-between mb-2'>
            <h1 className='text-[#364152] text-base font-medium'>{t('Service subtotal')} : </h1>
            <h2 className='text-primary text-sm font-semibold'>450 {t('EGP')}</h2>
          </div>


          {/*  distance * kilo + Service subtotal */}
          <div>
            <p className='text-[#575757] text-base font-normal'>
              {t('Delivery')} (
                <span>{t('base price')} : 450 {t('EGP')}  </span>  + 
                <span>{t('kilo')} : 2 كم </span>  *
                <span>{t('distance')} : 10 كم </span>
              )
            </p>
          </div>

        </section>


        <hr className="border-px border-[#CDD5DF] my-4" />
        

        {/* btn */}
        <section className='flex justify-between gap-4 mb-3 '>
          <button onClick={() => router.back()} className='w-[20%] h-14  border border-[#697586] text-[#697586] text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
            {t('Return')}
          </button>
          <button className='w-[25%] h-14 bg-primary text-white text-base font-medium rounded-3px hover:opacity-90 transition-opacity cursor-pointer'>
            200 {t('EGP')}  {t('Service booking')}
          </button>
        </section>



      </main>



















      <Map
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        initialPosition={
          selectedCoords ||
          (lat !== '' && lang !== '' ? { lat, lng: lang } : undefined)
        }
        onSelectAddress={({ address, lat: selLat, lng: selLng }) => {
          setCustomerAddress(address);
          setSelectedCoords({ lat: selLat, lng: selLng });
        }}
      />

      <TimeAndDate
        dateTimeOpen={dateTimeOpen}
        setDateTimeOpen={setDateTimeOpen}
        isLtr={isLtr}
        tempDate={tempDate}
        setTempDate={setTempDate}
        tempTime={tempTime}
        setTempTime={setTempTime}
        handleConfirmDateTime={handleConfirmDateTime}
      />

    </MainLayout>
  )
}

export default New_bookingPage
'use client'
import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: 'easeOut' },
  },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: -6, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.16, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.98,
    transition: { duration: 0.12, ease: 'easeIn' },
  },
};

function Content({
  getcatalog,
  search = "",
  setSearch,
  getteam,
  teamSearch = "",
  setTeamSearch,
  getbranches,
  formData,
  setFormData,
  getEditDetails,
}) {
  const {t} = useTranslation()

  const [open1, setOpen1] = useState(false);
  const [selected1, setSelected1] = useState(null);
  const [searchValue1, setSearchValue1] = useState("");
  const dropdownRef1 = useRef(null);

  const [open2, setOpen2] = useState(false);
  const [selected2, setSelected2] = useState([]);
  const [searchValue2, setSearchValue2] = useState("");
  const dropdownRef2 = useRef(null);
  const teamList = Array.isArray(getteam)
    ? getteam
    : getteam?.team || getteam?.stylists || getteam?.members || getteam?.data || [];

  const handleToggleStaff = (member) => {
    setSelected2((prev) => {
      const exists = prev.some((s) => s?.id === member?.id);
      const updated = exists
        ? prev.filter((s) => s?.id !== member?.id)
        : [...prev, member];
      setFormData?.((prevForm) => ({
        ...prevForm,
        stylist_ids: updated.map((s) => s?.id).filter(Boolean),
      }));
      return updated;
    });
    setSearchValue2("");
  };

    const [open3, setOpen3] = useState(false);
    const [selected3, setSelected3] = useState(null);
    const dropdownRef3 = useRef(null);

    const handleSelectBranch = (branch) => {
      const isAlreadySelected = selected3?.id === branch?.id;
      const nextBranch = isAlreadySelected ? null : branch;
      setSelected3(nextBranch);
      setFormData?.((prev) => ({
        ...prev,
        branch_id: nextBranch?.id || '',
        salon_id: nextBranch?.salon_id || nextBranch?.id || prev.salon_id,
      }));
      if (!isAlreadySelected) {
        setOpen3(false);
      }
    };

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (dropdownRef1.current && !dropdownRef1.current.contains(event.target)) { setOpen1(false); }
        if (dropdownRef2.current && !dropdownRef2.current.contains(event.target)) { setOpen2(false); }
        if (dropdownRef3.current && !dropdownRef3.current.contains(event.target)) { setOpen3(false); }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, []);

  const inputClassName = "w-4 h-4 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";
  const inputClassName2 = "w-5 h-5 appearance-none border border-gray-300 rounded-3px bg-white cursor-pointer relative transition-colors duration-150 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] after:absolute after:hidden checked:after:block checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:font-bold checked:after:top-1/2 checked:after:left-1/2 checked:after:-translate-x-1/2 checked:after:-translate-y-1/2";

  const handleSelectCatalog = (cat) => {
    const isAlreadySelected = selected1?.id === cat?.id;
    const nextCatalog = isAlreadySelected ? null : cat;
    setSelected1(nextCatalog);
    setSearchValue1("");
    setFormData?.((prev) => ({
      ...prev,
      catalog_id: nextCatalog?.id || '',
      category_id: nextCatalog?.category_id || nextCatalog?.classification?.id || '',
      name_ar: nextCatalog?.name || '',
      name_en: nextCatalog?.name_en || nextCatalog?.name || '',
      description_ar: nextCatalog?.description || prev.description_ar,
      description_en: nextCatalog?.description_en || prev.description_en,
    }));
    if (!isAlreadySelected) {
      setOpen1(false);
    }
  };

  const [selectedGender, setSelectedGender] = useState("men");
  const options = [
    { value: "men", label: "men" },
    { value: "women", label: "women" },
    { value: "children", label: "children" },
  ];

  const handleGenderChange = (value) => {
    setSelectedGender(value);
    setFormData?.((prev) => ({
      ...prev,
      for_men: value === "men" ? 1 : 0,
      for_women: value === "women" ? 1 : 0,
      for_kids: value === "children" ? 1 : 0,
    }));
  };

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setFormData?.((prev) => ({ ...prev, image: file }));
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    if (imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview);
    }
    setImageFile(null);
    setImagePreview(null);
    setFormData?.((prev) => ({ ...prev, image: null }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith('blob:')) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  useEffect(() => {
    const data = getEditDetails?.service;
    if (!data) return;

    setSelected1(
      data.catalog || {
        id: data.catalog_id,
        name: data.name_ar || data.name,
        name_en: data.name_en,
        classification: data.classification,
        description: data.description_ar || data.description,
      }
    );
    setSearchValue1("");
    setSelectedGender(
      data.for_men ? "men" : data.for_women ? "women" : data.for_kids ? "children" : "men"
    );
    setSelected2(data.stylists || []);
    setImageFile(null);
    setImagePreview(data.image || null);
  }, [getEditDetails]);

  useEffect(() => {
    const data = getEditDetails?.service;
    if (!data || !getbranches?.branches) return;
    const matchedBranch = getbranches.branches.find(
      (b) => b?.id === (data.branch_id || data.salon_id)
    );
    if (matchedBranch) {
      setSelected3(matchedBranch);
    }
  }, [getEditDetails, getbranches]);

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className='flex flex-col gap-4'
    >
      {/* Service name */}
      <motion.section variants={sectionVariants}>
        <div ref={dropdownRef1} className="relative">
          <label className="text-[#28292A] text-sm font-medium block mb-2">
              {t("Service name")} * ({t('Choose from the unified guide')})
          </label>

          <div className="relative flex items-center">
            <input
              type="text"
              placeholder={t("Service name")}
              value={searchValue1 || selected1?.name || ""}
              onClick={() => setOpen1(true)}
              onChange={(e) => {
                setSearchValue1(e.target.value);
                setSearch?.(e.target.value);
                setOpen1(true);
                setSelected1(null);
                setFormData?.((prev) => ({
                  ...prev,
                  catalog_id: '',
                  category_id: '',
                  name_ar: e.target.value,
                  name_en: e.target.value,
                }));
              }}
              className="w-full h-11 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none transition-colors duration-200"
            />

            <span
              onClick={() => setOpen1((prev) => !prev)}
              className="absolute left-3 cursor-pointer transition-transform duration-200"
            >
              {open1 ? (
                <img src="/images/icons/ArrowUp.svg" alt="up" />
              ) : (
                <img src="/images/icons/ArrowDown.svg" alt="down" />
              )}
            </span>
          </div>

          <AnimatePresence>
            {open1 && (
              <main className='border border-[#CDD5DF] border-t-0 h-50 overflow-y-auto'>
                <section className='px-4 py-2'>
                  <input
                    type="text"
                    placeholder={t("Search")}
                    value={search}
                    onChange={(e) => setSearch?.(e.target.value)}
                    className="w-full h-10 px-3 text-sm border border-[#C8C8C8] rounded-3px outline-none focus:border-primary text-[#364152] placeholder:text-[#9A9A9A]"
                  />
                  {getcatalog?.catalog?.map((cat) => {
                    const isSelected = selected1?.id === cat?.id;
                    return (
                      <main key={cat?.id}>
                        <div
                          onClick={() => handleSelectCatalog(cat)}
                          className='flex justify-between mt-3 cursor-pointer'
                        >
                          <div className='font-medium'>
                            <p className='text-[#364152] text-sm'>{cat?.name}</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className={inputClassName2}
                          />
                        </div>
                        <hr className="border-px border-[#CDD5DF] my-2" />
                      </main>
                    );
                  })}
                  
                </section>
                
              
              </main>
            )}
          </AnimatePresence>
        </div>
        <p className='text-[#A9A9A9] text-sm font-normal mt-1'>
          {t('The names and classifications of services are standardized and officially approved on the Zetim platform to ensure the quality of the search.')}
        </p>
      </motion.section>

      {/* gender */}
      <section className="grid grid-cols-3 gap-4">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex gap-2 border rounded-3px h-10 items-center px-3 cursor-pointer transition-all
              ${
                selectedGender === option.value
                  ? "border-primary bg-primary/10"
                  : "border-[#CDD5DF] bg-white"
              }`}
          >
            <input
              type="radio"
              name="gender"
              value={option.value}
              checked={selectedGender === option.value}
              onChange={() => handleGenderChange(option.value)}
              className={inputClassName}
            />

            <h1 className="text-[#364152] text-base font-normal">
              {t(option.label)}
            </h1>
          </label>
        ))}
      </section>

      {/* Classification & Category note */}
      <motion.section
        variants={sectionVariants}
        className='border border-primary bg-[#FDF7E8] p-2 rounded-3px transition-all duration-200 hover:shadow-sm'
      >
        <div className='flex justify-between'>
          <h1 className='text-primary text-sm font-medium'>
            <span>{t('Classification')} :</span>
            <span>{selected1?.classification?.name || selected1?.classification?.name_en || '-'}</span> 
          </h1>

          <h1 className='text-[#697586] text-sm font-medium'>
            <span>{t('Category')} :</span>
            <span>{selected1?.audience_label || selected1?.audience || '-'}</span> 
          </h1>
        </div>
        <p className='text-[#364152] text-sm font-normal mt-1'>{selected1?.description || '-'}</p>
      </motion.section>

      {/* image */}
      <motion.section variants={sectionVariants}>
        <h1 className='text-[#364152] text-base font-medium'>{t('Service image')}</h1>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
        <div
          onClick={() => fileInputRef.current?.click()}
          className='group relative w-full h-50 mt-2 overflow-hidden rounded-3px cursor-pointer border border-[#CDD5DF] hover:border-primary transition-colors duration-200'
        >
          {imagePreview && (
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute top-2 end-2 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-red-50 text-[#D92D20] border border-[#F97066]/40 flex items-center justify-center shadow-xs cursor-pointer transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </button>
          )}
          <img
            src={imagePreview || "/images/imge background.png"}
            alt=""
            className='w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]'
          />
          <div className='absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center'>
            <span className='bg-white/90 text-[#364152] text-sm font-medium px-4 py-2 rounded-3px'>
              {t('Upload image')}
            </span>
          </div>
        </div>
      </motion.section>

      {/* Service Description */}
      <motion.section variants={sectionVariants}>
        <h1 className='text-[#364152] text-base font-medium'>{t('Service Description')}</h1>
        <textarea
          placeholder={t('Enter service description')}
          rows={4}
          value={formData?.description_ar || ''}
          onChange={(e) =>
            setFormData?.((prev) => ({ ...prev, description_ar: e.target.value }))
          }
          className="border border-[#CDD5DF] rounded-3px w-full min-h-14 p-3 mt-1 text-sm text-[#364152] placeholder:text-[#9AA4B2] outline-none resize-none focus:border-primary transition-colors duration-200"
        />
      </motion.section>

      {/* price */}
      <motion.section
        variants={sectionVariants}
        className='border border-[#CDD5DF] bg-[#EDEDED] p-3 rounded-3px flex flex-col gap-2 transition-shadow duration-200 hover:shadow-xs'
      >
        <div className='flex flex-col gap-1'>
          <h3 className='text-[#364152] text-xs font-normal'>{t('Service price')}</h3>
          <input 
            type="number" 
            value={formData?.price ?? ''}
            onChange={(e) =>
              setFormData?.((prev) => ({ ...prev, price: e.target.value }))
            }
            className='border border-[#C8C8C8] focus:border-primary bg-white px-2 h-8 w-full rounded-3px placeholder:text-xs outline-none transition-colors duration-200' 
            placeholder={t('Service price')}
          />
        </div>

        <div className='flex flex-col gap-1'>
          <h3 className='text-[#364152] text-xs font-normal'>{t('Service duration (in minutes)')}</h3>
          <input 
            type="number" 
            value={formData?.duration_minutes ?? ''}
            onChange={(e) =>
              setFormData?.((prev) => ({ ...prev, duration_minutes: e.target.value }))
            }
            className='border border-[#C8C8C8] focus:border-primary bg-white px-2 h-8 w-full rounded-3px placeholder:text-xs outline-none transition-colors duration-200'  
            placeholder={t('Service duration (in minutes)')}
          />
        </div>

        <div className='flex gap-2 items-center'>
          <p className='flex items-center'>
            <input
              type="checkbox"
              checked={Boolean(formData?.is_home_service)}
              onChange={(e) =>
                setFormData?.((prev) => ({
                  ...prev,
                  is_home_service: e.target.checked ? 1 : 0,
                }))
              }
              className={inputClassName}
            />
          </p>
          <h3 className='text-[#364152] text-base font-normal'>{t('It can be served at home')}</h3>
        </div>
      </motion.section>

      {/* Staff selection */}
      <motion.div variants={sectionVariants} ref={dropdownRef2} className="relative">
        <label className="text-[#28292A] text-sm font-medium block mb-2">
          {t("Staff selection")}
        </label>

        <div className="relative flex items-center">
          <input
            type="text"
            placeholder={t("Staff selection")}
            value={searchValue2 || (selected2.length > 0 ? selected2.map((s) => s?.name).join('، ') : "")}
            onClick={() => setOpen2(true)}
            onChange={(e) => {
              setSearchValue2(e.target.value);
              setTeamSearch?.(e.target.value);
              setOpen2(true);
            }}
            className="w-full h-11 p-3 border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none transition-colors duration-200"
          />

          <span
            onClick={() => setOpen2((prev) => !prev)}
            className="absolute left-3 cursor-pointer transition-transform duration-200"
          >
            {open2 ? (
              <img src="/images/icons/ArrowUp.svg" alt="up" />
            ) : (
              <img src="/images/icons/ArrowDown.svg" alt="down" />
            )}
          </span>
        </div>

        <AnimatePresence>
          {open2 && (
            <main className='border border-[#CDD5DF] border-t-0 h-50 overflow-y-auto'>
              <section className='px-4 py-2'>
                <input 
                  type="text" 
                  value={teamSearch}
                  onChange={(e) => setTeamSearch?.(e.target.value)}
                  className='border border-[#C8C8C8] focus:border-primary bg-white px-2 h-8 w-full rounded-3px placeholder:text-xs outline-none transition-colors duration-200' 
                  placeholder={t('Search')}
                />

                <header className='flex justify-between mt-2'>
                  <h1 className='text-[#364152] text-sm font-medium'>{t('Selected staff')}</h1>
                  {selected2.length > 0 && (
                    <p className='w-fit px-2 py-1 border border-[#34C759] bg-[#E8FFEE] text-[#34C759] text-xs font-normal rounded-full transition-transform duration-150 hover:scale-105'>
                      تم الاختيار ({selected2.length})
                    </p>
                  )}
                </header>

                {teamList.map((member) => {
                  const isSelected = selected2.some((s) => s?.id === member?.id);
                  return (
                    <div key={member?.id}>
                      <div
                        onClick={() => handleToggleStaff(member)}
                        className='flex justify-between mt-2 rounded-3px p-1.5 -mx-1.5 hover:bg-gray-50 transition-colors duration-150 cursor-pointer'
                      >
                        <div className='text-sm'>
                          <h1 className='text-[#364152] font-medium'>{member?.name}</h1>
                          <h3 className='text-primary font-normal'>{member?.title || member?.role}</h3>
                        </div>

                        <div className='flex items-center'>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className={inputClassName2}
                          />
                        </div>
                      </div>

                      <div className="border border-[#E3E8EF] my-2" />
                    </div>
                  );
                })}
              </section>            
            </main>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Selecting the branch */}
      <section className='bg-[#F1F1F1] p-3 rounded-3px'>
        <header className='flex gap-2'>
          <p><img src="/images/icons/true_green_box.svg" alt="" className='w-5 h-5'/></p>
          <p className='text-[#364152] text-sm font-medium'>{t('Providing the service at a single branch')}</p>
        </header>

        <div ref={dropdownRef3} className="relative mt-3">
          <label className="text-[#28292A] text-sm font-medium block mb-2">
            {t("Selecting the branch")} *
          </label>

          <div className="relative flex items-center">
            <input
              type="text"
              readOnly
              placeholder={t("Select branch")}
              value={selected3?.name || ""}
              onClick={() => setOpen3((prev) => !prev)}
              className="w-full h-11 p-3 bg-white border border-[#CDD5DF] focus:border-primary text-sm text-[#7d8d84] rounded-3px outline-none cursor-pointer transition-colors duration-200"
            />

            <span
              onClick={() => setOpen3((prev) => !prev)}
              className="absolute left-3 cursor-pointer transition-transform duration-200"
            >
              {open3 ? (
                <img src="/images/icons/ArrowUp.svg" alt="up" />
              ) : (
                <img src="/images/icons/ArrowDown.svg" alt="down" />
              )}
            </span>
          </div>

          <AnimatePresence>
            {open3 && (
              <main className='border border-[#CDD5DF] border-t-0 bg-white h-30 overflow-y-auto'>
                <section className='px-4 py-2'>
                  {getbranches?.branches?.map((branch) => {
                    const isSelected = selected3?.id === branch?.id;
                    return (
                      <main key={branch?.id}>
                        <div
                          onClick={() => handleSelectBranch(branch)}
                          className='flex justify-between mt-3 cursor-pointer'
                        >
                          <div className='font-medium'>
                            <p className='text-[#364152] text-sm'>{branch?.name}</p>
                          </div>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            readOnly
                            className={inputClassName2}
                          />
                        </div>
                        <hr className="border-px border-[#CDD5DF] my-2" />
                      </main>
                    );
                  })}
                </section>
              </main>
            )}
          </AnimatePresence>
        </div>

      </section>

  
    </motion.main>
  )
}

export default Content

import React from 'react'
import Button from '../components/Button'

export default function Step1({step, setStep}) {
     function nextStep(){
      setStep(step + 1)
     }
  return (
    <div>
      <form  className="flex-1 flex flex-col justify-between py-6 px-2 md:px-6">
          <div className="flex flex-col gap-6">
            <div className="text-left">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Personal info</h1>
              <p className="text-slate-400 mt-2 text-base">
                Please provide your name, email address, and phone number.
              </p>
              {/* Form Fields */}
        <div className="mt-10 space-y-6">
          {/* Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-[#02295a]">
              Name
            </label>

            <input
              type="text"
              defaultValue="Vanessa Mint"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base font-medium text-[#02295a] outline-none focus:border-[#473dff] focus:ring-2 focus:ring-[#473dff]/20"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-[#02295a]">
              Email Address
            </label>

            <input
              type="email"
              defaultValue="vanessamint@"
              className="w-full rounded-lg border border-[#473dff] px-4 py-3 text-base font-medium text-[#02295a] outline-none focus:ring-2 focus:ring-[#473dff]/20"
            />
          </div>

          {/* Phone */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-[#02295a]">
                Phone Number
              </label>

              <span className="text-sm font-bold text-red-500">
                This field is required
              </span>
            </div>

            <input
              type="tel"
              placeholder="e.g. +1 234 567 890"
              className="w-full rounded-lg border border-red-400 px-4 py-3 text-base outline-none focus:ring-2 focus:ring-red-100"
            />
          </div>
        </div>
      </div>
            </div>
        
        </form>
        <Button onClick={nextStep}> 
          Next Step
        </Button>
    </div>
  )
}
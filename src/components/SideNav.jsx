import React from 'react';

const SideNav = ({ currentStep = 1 }) => {
  const steps = [
    { number: 1, subtitle: 'STEP 1', title: 'YOUR INFO' },
    { number: 2, subtitle: 'STEP 2', title: 'SELECT PLAN' },
    { number: 3, subtitle: 'STEP 3', title: 'ADD-ONS' },
    { number: 4, subtitle: 'STEP 4', title: 'SUMMARY' },
  ];

  return (
    <div className="relative w-full md:w-64  rounded-xl p-8 flex flex-row md:flex-col gap-6 overflow-hidden min-h-[160px] md:min-h-[500px]" style={{ backgroundImage: 'url("/assets/images/bg-sidebar-desktop.svg")' }}>
      {/* Decorative background shapes */}
        
      {steps.map((step) => {
        const isActive = currentStep === step.number;
        return (
          <div key={step.number} className="flex items-center gap-4 z-10">
            <div
              className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                isActive
                  ? 'bg-blue-100 text-indigo-900 border-blue-100'
                  : 'bg-transparent text-white border-white'
              }`}
            >
              {step.number}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs text-indigo-200 tracking-wider font-medium">{step.subtitle}</p>
              <p className="text-sm text-white font-bold tracking-wide">{step.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SideNav;
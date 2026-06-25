import React, {useState} from 'react'
import SideNav from './components/SideNav'
import Button from './components/Button'
import Step1 from './pages/Step1'
import Step2 from './pages/Step2'
import Step3 from './pages/Step3'
import Step4 from './pages/Step4'

const App = () => {
  const [step, setStep] = useState(1)

  function handleStepsChange(){

    switch (step) {
      case 1:
        return <Step1 />
      case 2:
        return <Step2 />
      case 3:
        return <Step3 />
      case 4:
        return <Step4 />
      default:
        return <Step1 />
    }
  }
  return (
    <div className="min-h-screen bg-blue-50/50 flex items-center justify-center p-4 antialiased">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 w-full max-w-4xl p-4 flex flex-col md:flex-row gap-8 min-h-[560px]">
        
        {/* Navigation Sidebar */}
        <SideNav  />

      
        {handleStepsChange()}


      </div>
    </div>
  )
}

export default App
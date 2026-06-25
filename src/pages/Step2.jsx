import React from 'react'
import Button from '../components/Button'

function Step2() {
  function previousStep() {
    setStep(step - 1)
  }

function nextStep() {
  setStep(step + 1)
}

return (
  <div>
    <Button onClick={previousStep}>Go Back</Button>
    <Button onClick={nextStep}>Next Step</Button>
  </div>
  )
}

export default Step2

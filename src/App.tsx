// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import { Button } from './components/ui/Button'
import { PlusIcon } from './icons/Plusicon.tsx'

function App() {

  return (
    <>
    <Button size="sm" variant="primary" text="Share Brain" />
    <Button startIcon={<PlusIcon size="md" />}  size="md" variant="secondary" text="Add Content" />
    <Button size="lg" variant="secondary" text="Add Content" />
    

    </>
  ) 
}

export default App

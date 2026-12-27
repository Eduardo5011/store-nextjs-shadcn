import React from 'react'
import {Button} from "@/components/ui/button"
import Hero from '@/components/home/Hero'
import FeaturedProducts from '@/components/home/FeaturedProducts'

function HomePage() {
  return (
    <div>
      <>
      <Hero/>
      <FeaturedProducts/>
      </>
      
    </div>
  )
}

export default HomePage
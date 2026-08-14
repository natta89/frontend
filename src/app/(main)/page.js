import React from 'react'
import Herosection from '../components/Herosection'
import Cardsection from '../components/Cardsection'
import Footersection from '../components/Footersection'

export default function Home() {
  return (
    <div>
      <Herosection />
      <Cardsection />
      <Footersection />
    </div>
  )
}
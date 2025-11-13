import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import CategoriaSection from '../components/CategoriaSection'
export default function Home() {
  return (
    <div className="quilmes-background">
       <Header />  
       <CategoriaSection />
       <Footer />
    </div>
  )
}

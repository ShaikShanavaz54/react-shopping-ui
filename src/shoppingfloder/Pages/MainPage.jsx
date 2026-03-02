 
 import React, {useState} from 'react'
 import Header from '../Components/Header'
 import Banner from '../Components/Banner'
import Footer from '../Components/Footer'
import Collection from '../Components/Collection'

import {Gents,Ladies} from '../data'
import WomenCollection from '../Components/WomenCollection'

 const MainPage = () => {

  const [gentsFashion, setGentsFashion] = useState(Gents)
  const [ladiesFashion, setLadiesFashion] = useState(Ladies)

  console.log(Gents)

   return (
     <div>
       <Header />
       <Banner />
       <Collection gentsFashion= {gentsFashion}/>
       <WomenCollection ladiesFashion ={ladiesFashion} />
       <Footer />

     </div>
   )
 }
 
 export default MainPage
 
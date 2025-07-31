import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/assets'

export const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'>
         <p>For better user-experience use the mobile app</p>
         <div className="app-download-platforms">
        <img src={assets.app_store} alt="" />
        <img src={assets.play_store} alt="" />
        
        </div>
        
        </div>
  )
}

import React from 'react'
import { GoPerson } from "react-icons/go";
import { FaPlus , FaWallet , FaCoins } from "react-icons/fa";
import './Info.css'

export default function Info() {
  return (
    <div className='info_container'>

        <div className='info_card'>
            <div className='info_card_title'>
                <h3>income</h3>
                <FaCoins className='icon' />
            </div>
            <div className='info_infos'>
                <span>15% +</span>
                <div>
                    <h2>45000000 rials</h2>
                    <p>this month</p>
                </div>
            </div>
        </div>

        <div className='info_card'>
            <div className='info_card_title'>
                <h3>Active subscriptions</h3>
                <FaWallet className='icon' />
            </div>
            <div className='info_infos'>
                <span>2% +</span>
                <div>
                    <h2>850</h2>
                    <p>compared to the previous month</p>
                </div>
            </div>
        </div>

        <div className='info_card'>
            <div className='info_card_title'>
                <h3>New registrations</h3>
                <FaPlus className='icon' />
            </div>
            <div className='info_infos'>
                <span>12% +</span>
                <div>
                    <h2>88</h2>
                    <p>This week</p>
                </div>
            </div>
        </div>

        <div className='info_card'>
            <div className='info_card_title'>
                <h3>All members</h3>
                <GoPerson className='icon' />
            </div>
            <div className='info_infos'>
                <span>8% +</span>
                <div>
                    <h2>1284</h2>
                    <p>In 30 day's</p>
                </div>
            </div>
        </div>

    </div>
  )
}

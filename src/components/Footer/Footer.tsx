import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'

const Footer = () => {

    const websiteData = [
        {
            icon: "",
            name: "Forex Telegram",
            description: "350K+ members, free market guidance &amp; learning"
        },
        {
            icon: "",
            name: "Crypto Telegram",
            description: "Free market guidance &amp; learning"
        },
        {
            icon: "",
            name: "Indian Market Telegram",
            description: "Free Indian guidance &amp; learning"
        },
        {
            icon: "",
            name: "Youtube",
            description: "4M+ subscribers, live sessions"
        },
        {
            icon: "",
            name: "Super Trades Instagram",
            description: "Free market guidance &amp; learning"
        },
        {
            icon: "",
            name: "WhatsApp Channel",
            description: "Free market guidance &amp; learning"
        },
        {
            icon: "",
            name: "WhatsApp Support",
            description: "Help from our team"
        }
    ]

    return (
        <div>
            <h3>Stay close to the community</h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4   m-2 items-center rounded-lg justify-center">
                <div className="flex items-center gap-4 rounded-lg border-2 border-green-50 bg-gray-800 ">
                    <div className="bg-gray-600 text-white p-2 rounded-lg w-15 h-10 flex items-center justify-center">
                        i
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="font-bold text-sm">Forex Telegram</span>
                        <p className="text-gray-300 text-xs">350K+ members, free market guidance &amp; learning</p>
                    </div>
                    <div>
                        <IoIosArrowForward className="text-gray-400" />
                    </div>
                </div>
                <div className="flex items-center gap-4 rounded-lg bg-gray-800 border-2 border-green-50">
                    <div className="bg-gray-600 text-white p-2 rounded-lg w-15 h-10 flex items-center justify-center">
                        i
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="font-bold text-sm">Forex Telegram</span>
                        <p className="text-gray-300 text-xs">350K+ members, free market guidance &amp; learning</p>
                    </div>
                    <div>
                        <IoIosArrowForward className="text-gray-400" />
                    </div>
                </div>

            </div>

        </div >

    )
}

export default Footer
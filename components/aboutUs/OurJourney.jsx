import React from 'react'
import Button from '../buttons/button'

function temp() {
    return (
        <div className="text-white w-full h-screen bg-blue-600 px-[10vw] flex items-center justify-center">
            <div className="bg-black w-full h-full py-[2vw]">
                <div className="h-1/3 flex">
                    <div className="w-2/3">
                        <Button
                            size="px-[2vw] py-[0.5vw]"
                            name="Contact us"
                        />
                        <h2 className="text-[1vw] font-bold">Explore <span className="bg-orange-500">10 Years</span> Of</h2>
                        <h2 className="text-[1vw] font-bold">Ideation. Innovation. Transformation</h2>
                        <p  className="text-[1vw] font-bold">Things have evolved quickly over the last decade, but there is one thing that stayed</p>
                        <p  className="text-[1vw] font-bold">the same- our aim to deliver transformative digital experiences.</p>
                    </div>


                    {/* Text Circular Animation */}
                    <div className="w-1/3 h-full">
                        <div className="h-full w-full flex justify-end">
                            <div className="w-[16vw] h-[16vw] border-[0.25vw] rounded-full border-dashed border-gray-500 flex items-center justify-center ">
                                <div className="w-[14vw] h-[14vw] rounded-full bg-[#FFAB00] flex items-center justify-center ">
                                <div className="w-[10vw] h-[10vw] rounded-full bg-black flex items-center justify-center text-[4vw] text-center font-bold">
                                    10
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Cards Section */}
                <div className=""></div>
            </div>
        </div>
    )
}

export default temp
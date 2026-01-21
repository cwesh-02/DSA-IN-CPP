import { Link } from "react-router-dom";

export default function Header()
{
return(
    <header className="bg-orange-600">

        <div className="flex justify-between container mx-auto p-8">
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" className="w-40 h-12"></img>
            
            <div className=" flex gap-15 items-center">
               
                <a className="font-semibold text-white transform transition hover:scale-105" href="https://www.swiggy.com/corporate/" target="blank">Swiggy Corporate</a>
                <a className="font-semibold text-white transform transition hover:scale-105" href="https://partner.swiggy.com/login#/swiggy" target="blank">Partner With Us</a>
                <a className="border border-white rounded-2xl py-3 px-4 font-semibold text-white transform transition hover:scale-105" href="https://www.swiggy.com/corporate/" target="blank" >Get The App</a>
                <a className="bg-black text-white border border-black rounded-2xl py-3 px-4 font-semibold  transform transition hover:scale-105" href="https://www.swiggy.com/corporate/" target="blank">Sign In</a>

            </div>

        </div>

        <div className="pt-16 pb-8 relative">

            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" className="h-110 w-60 absolute top-0 left-0"></img>
            <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" className="h-110 w-60 absolute top-0 right-0"></img>
            
            <div className=" text-5xl text-white font-bold max-w-[60%] container mx-auto text-center">
                Order Food.Discover Best Restaurants.Swiggy it
            </div>

            <div className="max-w-[70%] container mx-auto flex gap-7 mt-10">
                <input className="bg-white w-[40%] inline border-gray-300 rounded-2xl text-2xl px-2 py-4" placeholder="Delhi,India"></input>
                <input className="bg-white w-[50%] border-gray-300 rounded-2xl text-2xl px-2 py-4" placeholder="Search For Restaurant , Items or More"></input>
            </div>

        </div>



        <div className="max-w-[80%] container mx-auto flex ">

            <Link to="/restaurant">
                <img className="transform transition hover:scale-95" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png"></img>
            </Link>

            <a href="">
                <img className="transform transition hover:scale-95" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/8fa21ee7-affd-43a4-b14d-978c9b372159_DO2BU.png"></img>
            </a>

        </div>

    </header>
)
}
import { dineoutRestaurants } from "./utils/DineData"
import DineCard from "./DineCard"

export default function DineOption()
{
    return(
        <div className="w-[80%] mx-auto mt-20 font-semibold">
            <h1 className="flex flex-col font-semibold text-3xl">Discover Best Restaurants For DineOut</h1>
            
            <div className="flex flex-nowrap overflow-x-auto mt-10 gap-3">
                {
                    dineoutRestaurants.map((RestData)=><DineCard key={RestData.info.id} RestData={RestData}/>)
                }
            </div>
        </div>
    )
}
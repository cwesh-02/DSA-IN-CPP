import { imageGridCards } from "./utils/FoodData"
import FoodCard from "./FoodCard"

export default function FoodOption()
{
    return(
        <>
            <div className="w-[80%] container mx-auto flex flex-wrap mt-11 gap-5 justify-center items-center">
                {
                    imageGridCards.map((foodData)=><FoodCard key={foodData.id} foodData={foodData}/>)
                }
            </div>
        </>
    )
}
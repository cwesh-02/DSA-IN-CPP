import { GrocerGridCard } from "./utils/Grocery"
import GroceryCard from "./GroceryCard"

export default function GroceryOption()
{
    return(
        <div className="mt-15 w-[80%] container mx-auto">
            <h1 className="text-3xl mx-auto ml mt-10 font-semibold">Shop Groceries On Instamart</h1>
            <div className="w-[80%] container mx-auto flex flex-nowrap overflow-x-auto mt-11 gap-5 ">
                    {
                        GrocerGridCard.map((foodData)=><GroceryCard key={foodData.id} foodData={foodData}/>)
                    }
            </div>
        </div>
    )
}
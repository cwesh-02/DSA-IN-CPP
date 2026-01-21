import GroceryOption  from "./GroceryOption"

export default function GroceryCard({foodData})
{
    return(
        <div className="flex-none">
        <a href={foodData.action.link}>
            <img className="h-40 w-40" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + foodData.imageId}></img>
            <h2 className="text-center font-semibold">{foodData.action.text}</h2>
        </a>
        </div>
    )

}
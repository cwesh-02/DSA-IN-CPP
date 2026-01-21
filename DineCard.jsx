export default function DineCard({RestData})
{
    return(
        <div className="max-w-sm flex-none mb-20">

        <a target="_blank" href={RestData.cta.link}>

        <div className="relative">
            <img className="w-80 h-48" src={"https://media-assets.swiggy.com/swiggy/image/upload/" + RestData.info.mediaFiles[0].url}></img>
            <p className="absolute bottom-3 left-3 text-white text-1xl z-10">{RestData.info.name}</p>
            <p className="absolute bottom-3 right-3 text-white text-1xl z-10">{RestData.info.rating.value}</p>
            <div className="absolute bg-linear-to-t from-black h-16 bottom-0 left-0 right-0"></div>
        </div>
        </a>
        </div>
    
    )
}
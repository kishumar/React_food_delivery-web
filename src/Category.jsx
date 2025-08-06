import { MdOutlineFreeBreakfast } from "react-icons/md";
import { GiCookingPot, GiOpenedFoodCan } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { TiThSmallOutline} from "react-icons/ti";
import { MdFoodBank } from "react-icons/md";
import { LuCookingPot } from "react-icons/lu";
import { GiChicken } from "react-icons/gi";

 const categories = [
    {
        id: 1,
    name: "All",
    image: <TiThSmallOutline className="w-[60px] h-[60px]" />
    },

    {
        id: 2,
    name: "soups",
    image: <GiCookingPot className="w-[60px] h-[60px]" />
    },

    {
        id: 3,
    name: "breakfast",
    image: <MdOutlineFreeBreakfast className="w-[60px] h-[60px]"/>
    },
    {
        id: 4,
    name: "pasta",
    image: <GiOpenedFoodCan className="w-[60px] h-[60px]"/>
    },
    {
        id: 5,
    name: "main_course",
    image: <MdFoodBank className="w-[60px] h-[60px]"/>
    },
    {
        id: 6,
    name: "burger",
    image: <GiHamburger className="w-[60px] h-[60px]"/>
    },
    {
        id: 7,
    name: "pizza",
    image: <LuCookingPot className="w-[60px] h-[60px]"/>
    },
]

export default categories;
import React from "react";
import BadgeButton from "../ui/badge-button";
import AiInput from "../ui/ai-input";

const AiInputCard = () => {
    return (
        <div>
           <div className="w-[61.5%] p-2 my-20 shadow rounded-3xl bg-white mx-auto">
                <div className="h-full p-6 my-20 bg-[#f4f4f4] shadow rounded-3xl mx-auto">
                    <BadgeButton >Latest component</BadgeButton>
                    <AiInput/>
            </div>
          </div>
        </div>
    )
}

export default AiInputCard;
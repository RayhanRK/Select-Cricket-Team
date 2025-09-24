import React, { useState } from 'react';
import profileImg from "../../assets/flag-icon.png";
import flagImg from "../../assets/profile-icon.png";
import { toast } from 'react-toastify';

const PlayerCard = ({player ,setAvailableBalance , availableBalance,purchasedPlayers,setPurchasedPlayers}) => {

    const [isSelected, setIsSelected] = useState(false)

    const handleSelected =(playerData)=>{

      const playerPrice =parseInt(playerData.price.replace("USD","").replace(",","").trim())
      // console.log(playerPrice)
      if (playerPrice > availableBalance){
      toast("Not Enough Balance!!")
        return
      }
      if(purchasedPlayers.length=== 6){
        toast("6 players already taken")
        return
      }
      setIsSelected(true);
      setAvailableBalance(availableBalance - playerPrice);

      setPurchasedPlayers([...purchasedPlayers,playerData])
    };

    return (


      <div className="card bg-base-100 shadow-sm p-4 mt-10">
        <figure>
          <img className="w-full h-[300px]"
           src={player.player_image}/>
        </figure>
        
        <div className="mt-4">
            <div className="flex">
                <img src={profileImg} className="w-[28px]" alt="" />
            <h2 className="card-title ml-2">{player.player_name}</h2>
            </div>

            <div className="flex justify-between mt-4 border-b-1 border-gray-400 mb-4">
               <div className="flex items-center">
                <img src={flagImg} className="w-[20px]" alt="" />
                <span className="ml-2">{player.player_country}</span>          
               </div>
                  <button className="btn mb-3">{player.player_role}</button>
            </div>

            <div className="flex justify-between font-bold mb-2">
              <span>Rating</span>
              <span>{player.random_rating}</span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="font-bold">{player.batting_style}</span>
              <span>{player.bowling_style}</span>
            </div>
    
          <div className="card-actions justify-between items-center">
            <p className="font-bold">{player.price}</p>

            <button disabled={isSelected} onClick={() =>{handleSelected(player)}} className="btn">{isSelected === true? "Selected":"Choose Player"}</button>

          </div>
        </div>

      </div>
    );
};

export default PlayerCard;

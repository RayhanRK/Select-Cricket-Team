import React from 'react';
import deleteImg from "../../assets/delete-icon.png";
const SelectedCards = ({player,removePlayer}) => {
    const handleRemove =()=>{
        // console.log("I am from selected cards.jsx");
      removePlayer(player)
    }
    return (

      <div className=' border-2 border-gray-400 flex justify-between items-center rounded-xl mt-5'>

        <div className='flex items-center p-2' >
            <img className='w-[50px] h-[50px] rounded-xl' src={player.player_image} 
            alt="" srcset="" />
         <div className='ml-2'>
            <h3 className='font-bold'>{player.player_name}</h3>
            <p className='text-xs text-gray-400' >{player.player_role}</p>
         </div>
        </div>
        <div onClick={handleRemove} className='mr-4'>
            <img className='h-[30px]' src={deleteImg} alt="" />
        </div>

      </div>

    );
};

export default SelectedCards;
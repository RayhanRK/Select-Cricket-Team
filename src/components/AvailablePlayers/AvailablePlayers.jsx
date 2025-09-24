import { use } from "react";
import PlayerCard from "../PlayerCard/PlayerCard";

const AvailablePlayers = ({ playersPromise,setAvailableBalance,availableBalance,purchasedPlayers,setPurchasedPlayers}) => {
  const playersData = use(playersPromise);
  // console.log(playersData);

  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
     {
      playersData.map(player => <PlayerCard setPurchasedPlayers={setPurchasedPlayers} purchasedPlayers = {purchasedPlayers}

        setAvailableBalance ={setAvailableBalance} availableBalance={availableBalance} player={player}  key={player.player_name} ></PlayerCard>)
     }

    </div>
  );
};

export default AvailablePlayers;



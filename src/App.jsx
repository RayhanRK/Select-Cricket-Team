import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/availablePlayers/availablePlayers";
import Navbar from "./components/NavBar/Navbar";
import SelectedPlayers from "./components/selectedPlayers/selectedPlayers";

 import { ToastContainer } from 'react-toastify';

const fetchplayers = async ()=>{
  const res = await fetch("./players.json")
  return res.json();
}

const playersPromise = fetchplayers();

function App() {
  const [toggle,setToggle] = useState(true)
  const [availableBalance, setAvailableBalance] = useState(10000000)
  const [purchasedPlayers,setPurchasedPlayers] = useState([])

  const removePlayer = (p) =>{
    // console.log(p)
  const filterData = purchasedPlayers.filter(ply =>ply.player_name !== p.player_name);
  setPurchasedPlayers(filterData);
  setAvailableBalance( availableBalance + parseInt(p.price.replace("USD","").replace(",","").trim()) )
  
  }
  return ( 
    <>
    <Navbar availableBalance = {availableBalance} ></Navbar>
    <div className="max-w-[1200px] mx-auto flex justify-between items-center mt-5">
      {/* dynamic count bar */}
      <h1 className="font-bold text-2xl">{ toggle === true ? "Available Players" :`Selected Player (${purchasedPlayers.length}/6)`}</h1>

      <div className="font-semibold">
        <button onClick={() =>setToggle(true)} className={`px-4 py-3 ${toggle === true? 'bg-[#E7FE29]' :"" } border-1 border-gray-400 border-r-0 rounded-l-2xl`}>Available</button>
        <button onClick={() =>setToggle(false)} className={`px-3 py-3 ${toggle === false? 'bg-[#E7FE29]' :"" }  border-1 border-gray-400 border-l-0 rounded-r-2xl`}>Selected<span> ({purchasedPlayers.length})</span></button>
      </div>
    </div>

    {
      toggle === true ?<Suspense fallback={<div className="flex justify-center"><span className="loading loading-spinner loading-xl "></span></div>} >

      <AvailablePlayers purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}
      setAvailableBalance = {setAvailableBalance} availableBalance={availableBalance} playersPromise = {playersPromise}></AvailablePlayers></Suspense> : 
      <SelectedPlayers purchasedPlayers={purchasedPlayers} removePlayer={removePlayer}></SelectedPlayers>
    }

    <ToastContainer/>
    {/* <ToastContainer></ToastContainer> */}
    </>
  );
}

export default App;

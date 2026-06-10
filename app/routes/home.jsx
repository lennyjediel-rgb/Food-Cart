import { Welcome } from "../welcome/welcome";
import { useState } from "react";



export default function Home() {
  let [desserts,setList]= useState([
    {
      image:"image-waffle-desktop.jpg",
      name:"Waffle",
      description:"Waffle with berries", 
      price:"6.50",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-creme-brulee-desktop.jpg",
      name:"Creme Brulee",
      description:"Vanilla Bean Creme Brulee",
      price:"7.00",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-macaron-desktop.jpg",
      name:"Macaron",
      description:"Macaron Mix of Five",
      price:"8.00",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-tiramisu-desktop.jpg",
      name:"Tiramisu",
      description:"Classic Tiramisu",
      price:"5.50",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-baklava-desktop.jpg",
      name:"Baklava",
      description:"Pistachio Baklava",
      price:"4.00",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-meringue-desktop.jpg",
      name:"Pie",
      description:"Lemon Meringue Pie",
      price:"5.00",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-cake-desktop.jpg",
      name:"Cake",
      description:"Red Velvet Cake",
      price:"4.50",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-brownie-desktop.jpg",
      name:"Brownie",
      description:"Salted Caramel Brownie",
      price:"5.50",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
    {
      image:"image-panna-cotta-desktop.jpg",
      name:"Panna Cotta",
      description:"Vanilla Panna Cotta",
      price:"6.50",
      button:"icon-add-to-cart.svg",
      quantity:"0"
    },
  ]);
  
  const count = desserts.reduce(
  (total, dessert) => total + dessert.quantity,
  0
  
);

const addToCart = (index) => {
  const updatedDesserts = [...desserts];

  updatedDesserts[index].quantity = 1;

  setList(updatedDesserts);
};

const increment = (index) => {
  const updatedDesserts = [...desserts];

  updatedDesserts[index].quantity++;

  setList(updatedDesserts);
};

const decrement = (index) => {
  const updatedDesserts = [...desserts];

  if (updatedDesserts[index].quantity > 0) {
    updatedDesserts[index].quantity--;
  }

  setList(updatedDesserts);
};

  return(
    <>
    <body>
      <header>
        <h1 className="text-4xl text-[#351c1b] py-4 mt-10 ml-10 mb-5">Desserts</h1>
      </header>
      <main className="grid grid-cols-2 gap-10 mx-auto">
        <div className="grid grid-cols-3 gap-5 px-10">
          {desserts.map((dessert,index) =>(
        <div key={index} className="flex gap-10 mx-auto">
          <div>
          <div className=" relative flex flex-col">
            <img src={dessert.image} className="rounded-xl   transition-all
  duration-300
  hover:scale-105"></img>
            {dessert.quantity === 0 ? (

    <button
      onClick={() => addToCart(index)}
      className="
      absolute
      bottom-[-18px]
      bg-white
      border
      px-6
      py-2
      rounded-full
      flex
      gap-2
      items-center
      hover:border-[#c73b0f]
hover:text-[#c73b0f]
hover:shadow-lg
      "
    >
      <img src={dessert.button} />

      Add to Cart
    </button>

  ) : (

    <div
      className="
      absolute
      bottom-[-18px]
      bg-orange-600
      text-white
      px-6
      py-2
      rounded-full
      flex
      gap-6
      items-center
      "
    >
      <button className="hover:border-[#c73b0f]
hover:text-[#c73b0f]
hover:shadow-lg"
        onClick={() => decrement(index)}
      >
        -
      </button>

      <span>
        {dessert.quantity}
      </span>

      <button className="hover:border-[#c73b0f]
hover:text-[#c73b0f]
hover:shadow-lg"
        onClick={() => increment(index)}
      >
        +
      </button>
    </div>

  )}
        </div>
          <div className="flex flex-col gap-2 pt-4">
            <h2 className="opacity-50 ">{dessert.name}</h2>
            <p className="font-bold text-2xl">{dessert.description}</p>
            <p className="text-amber-700 text-2xl">${dessert.price}</p>
          </div>
          </div>

        </div>
          ))}
        </div>
      <div className="flex flex-col">
        
        <p className="text-3xl">Your cart ({count})</p>
          <img src ="illustration-empty-cart.svg"></img>
      </div>
      </main>
    </body>
    </>
  );
   
};



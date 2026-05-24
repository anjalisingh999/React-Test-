import React from "react";
import {useParams} from "react-router-dom"
import {useState,useffect} from "react";
import {products} from "./data"

const Products=()=>{

    const{category}=useParams();
    const{filtered, Setfiltered}=useState([]);

useEffect(() => {
  if (category==="all"){
    setfiltered(products)
  }
  else{
     setFiltered(products.filter(p=>p.category===category));
  }
}, [category]);

return(
  <div className= "product-container">
    {filtered.map((p)=>(
      <div className="product-card">
      <Link to={`/item/${p.id}`}key={p.id} >
          <img src={p.img} alt={p.name} width="150"/>
          <p>{p.name}</p>
        
      </Link>
      </div>
    ))}
  </div>
);
};

export default router;


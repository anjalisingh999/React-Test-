import React, { useState, useEffect } from "react";

// const EcomApp2 = () => {
//   const [data, setData] = useState([]);
//    const[page,setPage]=useState(null);
//   const [selectedCategory, setSelectedCategory] = useState("all");

//   useEffect(() => {
//     setTimeout(() => {
//       fetch("https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json")
//         .then((res) => res.json())
//         .then((fData) => setData(fData));
//     }, 1000);
//   }, []);

//   if (data.length === 0) {
//     return <p>Loading...</p>;
//   }

//   const filteredData =  //map and filter both return array
//     selectedCategory === "all"? data: data.filter((item) => item.category === selectedCategory);

//   return (
//     <div>
//       {/* Category Buttons */}
//       <div>
//         <button onClick={() => setSelectedCategory("all")}>All</button>
//         <button onClick={() => setSelectedCategory("Electronics & Gadgets")}>Electronics</button>
//         <button onClick={() => setSelectedCategory("Fashion & Apparel")}>Fashion</button>
//         <button onClick={() => setSelectedCategory("Beauty & Personal Care")}>Beauty & Personal Care</button>
//          <button onClick={() => setSelectedCategory("Home & Kitchen")}>Home & Kitchen</button>
//          <button onClick={() => setSelectedCategory("Health & Fitness")}>Health & Fitness</button>
//       </div>

//       {/* Products */}
//       {filteredData.map((ele, index) => ( //Why ran Map on FilteredData Instead of Data?
//         <div key={index}>
//           <h1>{ele.name}</h1>
//           <img src={ele.image} alt="" height="60px" />
//           <p>{ele.priceCents}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default EcomApp2;


const EcomApp2 = () => {
  const [data, setData] = useState([]);
   const[page,setPage]=useState('');

    return (
    <div>
      {/* Category Buttons */}
      <div>
        <button onClick={() => setSelectedCategory("all")}>All</button>
        <button onClick={() => setSelectedCategory("Electronics & Gadgets")}>Electronics</button>
        <button onClick={() => setSelectedCategory("Fashion & Apparel")}>Fashion</button>
        <button onClick={() => setSelectedCategory("Beauty & Personal Care")}>Beauty & Personal Care</button>
         <button onClick={() => setSelectedCategory("Home & Kitchen")}>Home & Kitchen</button>
         <button onClick={() => setSelectedCategory("Health & Fitness")}>Health & Fitness</button>
    </div>
    );
};
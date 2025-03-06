const products =[
  {id:1,name:"ipone",color:"gold",price:2500},
  {id:2,name:"ipone",color:"balck",price:3000},
  {id:3,name:"ipone",color:"gold",price:500},
  {id:4,name:"ipone",color:"black",price:1000},
  {id:5,name:"ipone",color:"gold",price:1500},
];

// forEsch-----  
// products.forEach(products=>{
//   if(products.color==="gold"){
    // console.log(products)
//   }
// });


// const newProducts = products.filter(products=> products.price>2000);
// console.log(newProducts);

const produ =products.find(p=>p.color==="gold");
console.log(produ);
 const newProduct= products.filter(pi=>pi!=4);
 console.log(newProduct)

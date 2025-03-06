const numbers = [1,2,3,4,5,6];
let temp =[];
for(let index=0; index<numbers.length;index++){
  const element = numbers[index];
  const sum= element+2;
  temp.push(sum)
  
}
console.log(temp);


//  const newArray= numbers.map(valu=>valu+1);
//  console.log(newArray);

const newArray= numbers.map(valu=>{
  return valu*valu;
});
console.log(newArray)

const friend =["rahim","korim","hero alom"];
const newfriend = friend.map((elemen,indx)=>{
  console.log(elemen,indx)
})
class vehical{
  constructor(name,price){
    this.name=name;
    this.price=price
  }
  move(){
    console.log("ami cholachol korte pari")
  }
}

class bus extends vehical{
  constructor(name,price,seat){
    super(name,price);
    this.seat= seat;
  }
  route(){
    console.log("dhaka to cox")
  }
}

const starExpres= new bus("kotalipa","7566","42");
console.log(starExpres)


const greenLine = new vehical("greenline","45545");
greenLine.move();
console.log(greenLine)
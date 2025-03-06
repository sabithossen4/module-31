class products{
  malik= "sabit hossen";

  constructor(name,price,brand,malik){
    this.name=name;
    this.price=price;
    this.brandName=brand;
    this.malik=malik;
  }

  details(){
    
    console.log(`ami ${this.name} details`)

  }
}
const iphone = new products("iphone","4553","apple","jobs");
console.log(iphone);

const xiaomi = new products("redmi","4553","mi","amar bondu");
console.log(xiaomi);
iphone.details()

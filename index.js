const {initializeDatabase} = require("./db/db.connect");

const Car = require("./models/car.models");
initializeDatabase();


const carData1 = {
  brand: "Honda",
  model: "Civic",
  year: 2018,
  bodyStyle: "Coupe",
  fuelType: "Gasoline",
  transmission: "Manual",
  engine: "1.5L Turbocharged Inline-4",
  mileage: 40000,
  color: "Black",
  price: 1800000,
  condition: "Used",
  description: "Sporty Civic coupe with low mileage and manual transmission.",
  photos: [
    "https://example.com/civic-photo1.jpg",
    "https://example.com/civic-photo2.jpg",
    "https://example.com/civic-photo3.jpg"
  ]
};

const carData2 = {
  brand: "Ford",
  model: "Mustang",
  year: 2019,
  bodyStyle: "Convertible",
  fuelType: "Gasoline",
  transmission: "Automatic",
  engine: "5.0L V8",
  mileage: 25000,
  color: "Red",
  price: 3500000,
  condition: "Used",
  description: "Exciting Ford Mustang convertible with powerful V8 engine.",
  photos: [
    "https://example.com/mustang-photo1.jpg",
    "https://example.com/mustang-photo2.jpg",
    "https://example.com/mustang-photo3.jpg"
  ]
};

async function createCar1(carData1){
    try{
      const car = new Car(carData1)
      const saveCar = await car.save();
      console.log("New Car Data", saveCar);
    } catch(error){
      throw error
    }  
}
async function createCar2(carData2){
    try{
      const car = new Car(carData2)
      const saveCar = await car.save();
      console.log("New Car Data", saveCar);
    } catch(error){
      throw error
    }  
}
// createCar1(carData1);
// createCar2(carData2);

// to get all the car in DB
async function readAllCars(){
    try{
      const allCars = await Car.find()
      console.log(allCars);
    } catch(error){
        console.log(error)
    }
}
readAllCars();
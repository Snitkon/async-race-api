import { ICarCreateUpdate } from "components/car/car";

const carBrands = [
  'Tesla',
  'Cevrolet',
  'Porsche',
  'Audi',
  'Lexus',
  'Ford',
  'Volkswagen',
  'Honda',
  'BMW',
  'Mercedes',
  'Toyota',
];
const carModels = [
  'Model S',
  'Camaro',
  'Cayenne',
  'A4',
  'Rx',
  'Mustang',
  'Jetta',
  'Civic',
  'M5',
  'CLS63',
  'Camry',
]



const getRandomCarName = () => {
   const brands = carBrands[Math.floor(Math.random() * carBrands.length)];
   const models = carModels[Math.floor(Math.random() * carModels.length)];
   return `${brands} ${models}`;
};

export const randomColorRGBA = (min = 0, max = 255) => {
  const random = () => min + Math.floor(Math.random() * (max - min + 1));

  const r = random();
  const g = random();
  const b = random();

  return `rgb(${r},${g},${b})`;
};

// const getRandomCarColor = () => {
//   const hexColorLetters = 'ABCDEF0123456789';
//   let carColor = '#';

//   for (let i = 0; i < 6; i += 1) {
    
//     carColor += hexColorLetters[Math.floor(Math.random() * 16)];
//   }

//   return carColor;
// };

export const generateRandomCars = (carCount = 100): ICarCreateUpdate[] =>
  new Array(carCount)
    .fill(1)
    .map(() => ({ name: getRandomCarName(), color: randomColorRGBA() }));
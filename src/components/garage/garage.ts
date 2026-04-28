import { Car, ICarDataMovement } from '../car/car';
import { getCars, getDataMovement, getDriveStatus, getStartEngine, getStopEngine} from '../api';
import { garage } from './../../script';
// import { DrivingStatus,} from 'components/types';
import store from '../store';
import share from '../collective/share';
import { DrivingStatus} from 'components/types';
import { animation, getDistanceBtwElements } from '../tools/animation';
// import share from 'components/collective/share'


// export const GARAGE = document.createElement('ul');
// GARAGE.className = 'cars';

export async function startStop(car: HTMLElement, carid: number, status: string) {
  const dataMovement = await getDataMovement(carid, status);
  const time = dataMovement.distance / dataMovement.velocity;

  if (status === 'started') {
    window.requestAnimationFrame(() => {
      car.style.transitionProperty = 'left';
      car.style.transitionDuration = `${time}ms`;
      car.style.left = 'calc(100% - 100px)';
    });
  } else {
    car.style.left = '0';
    car.style.transition = 'none';
  }
}

export const renderCarGarage = (): string =>
  `<h2 class="title">Garage (${store.carsCount} cars)</h2>
<p class="text">Page #${store.carsPage}</p>
<ul class="car">
${store.cars
  .map((catItem) => {
    const car = new Car(catItem);
    return car.createCarTemplate();
  })
  .join('')}
</ul>`;



export const updateGarage = async (): Promise<void> => {
  const { items, count } = await getCars(store.carsPage);
  store.cars = items;
  store.carsCount = count;

  const nextBtn = document.getElementById('next') as HTMLButtonElement;
  nextBtn.disabled = store.carsPage * 7 >= Number(store.carsCount);

  const prevBtn = document.getElementById('prev') as HTMLButtonElement;
  prevBtn.disabled = store.carsPage <= 1;
};

export function startStopMovement(carid: number, status: string): void {
  const carElement = garage!.querySelector(`#car-${carid}`) as HTMLDivElement;
  startStop(carElement, carid, status);
}

export const startDriving = async (id: number): Promise<DrivingStatus> => {
  const startBtn = share.getStartBtn(id);
  startBtn.disabled = true;
  startBtn.classList.toggle('enabling', true);

  const { velocity, distance }: ICarDataMovement = await getStartEngine(id);

  const time = Math.round(distance / velocity);

  startBtn.classList.toggle('enabling', false);

  const stopBtn = share.getStopBtn(id);
  stopBtn.disabled = false;

  const car = share.getCarElem(id);
  const finish = share.getFinishElem(id);
  const distanceBtwElem = Math.floor(getDistanceBtwElements(car, finish)) + 100;

  store.animation[id] = animation(car, distanceBtwElem, time);

  const { success } = await getDriveStatus(id);
  if (!success) window.cancelAnimationFrame(store.animation[id].id);

  return { success, id, time };
};

export const stopDriving = async (id: number): Promise<void> => {
  const stopBtn = share.getStopBtn(id);
  stopBtn.disabled = true;
  stopBtn.classList.toggle('enabling', true);

  await getStopEngine(id);

  stopBtn.classList.toggle('enabling', false);

  const startBtn = share.getStartBtn(id);
  startBtn.disabled = false;

  const car = share.getCarElem(id);
  car.style.transform = 'translateX(0)';
  if (store.animation[id]) window.cancelAnimationFrame(store.animation[id].id);
};

// export const startDriving = async (id: number): Promise<DrivingStatus> => {
//   const startBtn = origin.getStartBtn(id);
//   startBtn.disabled = true;
//   startBtn.classList.toggle('enabling', true);

//   const { velocity, distance }: Engine = await getStartEngine(id);

//   const time = Math.round(distance / velocity);

//   startBtn.classList.toggle('enabling', false);

//   const stopBtn = refs.getStopBtn(id);
//   stopBtn.disabled = false;

//   const car = origin.getCarElem(String(id));
//   const finish = refs.getFinishElem(id);
//   const distanceBtwElem = Math.floor(getDistanceBtwElements(car, finish)) + 100;

//   store.animation[id] = animation(car, distanceBtwElem, time);

//   const { success } = await getDriveStatus(id);
//   if (!success) window.cancelAnimationFrame(store.animation[id].id);

//   return { success, id, time };
// };


// function renderCarTracks(): void {
//   const carsTemplate = store.cars.map((carItem) => {
//     const car = new Car(carItem);
//     return car.createCarTemplate();
//   });
//   GARAGE.innerHTML = carsTemplate.join('');
// }

// export function renderGarage(el: HTMLElement): void {
//   console.log(el);
//   const title = document.createElement('h2');
//   title.classList.add('title');
//   title.textContent = `Garage (${store.carsCount} cars)`;
//   const subTitle = document.createElement('p');
//   subTitle.classList.add('text');
//   subTitle.textContent = `Page #${store.carsPage};`;
//   el.insertAdjacentElement('beforeend', title);
//   el.insertAdjacentElement('beforeend', subTitle);
//   el.insertAdjacentElement('beforeend', GARAGE);


// share.origin.addEventListener('click', async event => {
//   const target = <HTMLElement>event.target;
//   const carIdStr = target.getAttribute('data-carId')!;
//   const carId = Number(carIdStr)
//   if (target.classList.contains('start') || target.classList.contains('stop')) {
//     // startDriving(carId);
//     getDriveStatus(carId)

//     // const status = target.classList.contains('start') ? 'started' : 'stopped';

//     // getDataMovement(carId, status)
//     // const id = Number(target.id.split('start-engine-car-')[1]);
//   }
// });
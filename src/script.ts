// import { Car} from './components/car/car';
import { createCar, getDeleteCar, saveWinner, updateCar } from './components/api';
import { renderPage } from './components/page/page';
import {
  renderCarGarage,
  startDriving,
  startStopMovement,
  stopDriving,
  updateGarage,
} from './components/garage/garage';
import store from './components/store';
import './style.css';
import { renderWinners, setSortOrder, updateWinners } from './components/winners/winners';
import { SortBy, View } from './components/collective/enums';
import share from './components/collective/share';
import { generateRandomCars } from './components/tools/generCars';
import { race } from './components/tools/raceCars';

// export let header: HTMLElement | null;
// export let garage: HTMLElement | null;
// export let createUpdateForm: HTMLElement | null;

export let header = document.getElementById('header');
export let garage = document.getElementById('garage');
export let winners = document.getElementById('winners-page');
export let createUpdateForm = document.getElementById('forms-container');

renderPage();
await updateGarage();
getDOMElements();

createUpdateForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const element = e.target as HTMLFormElement;
  if (element.classList.contains('create-form')) {
    createNewCar(element);
  }
  if (element.classList.contains('update-form')) {
    editCar(element);
  }
});

garage?.addEventListener('click', async (e) => {
  const element = e.target as HTMLDivElement;
  const carIdStr = element.getAttribute('data-carId')!;
  const carId = Number(carIdStr);
  if (element.classList.contains('start') || element.classList.contains('stop')) {
    const status = element.classList.contains('start') ? 'started' : 'stopped';
    startStopMovement(carId, status);
    if (element.classList.contains('start')) {
      share.getStartBtn(carId).disabled = true;
      share.getStopBtn(carId).disabled = false;
    } else if (element.classList.contains('stop')) {
      share.getStartBtn(carId).disabled = false;
      share.getStopBtn(carId).disabled = true;
    }
  }

  if (element.classList.contains('remove')) {
    deleteCar(carId);
  }

  if (element.classList.contains('select')) {
    const carItem = store.cars.find((item) => item.id === carId);
    const updateNameInput = createUpdateForm?.querySelector('input[name="update-name"]') as HTMLInputElement;
    const updateColorInput = createUpdateForm?.querySelector('input[name="update-color"]') as HTMLInputElement;
    const updateBtn = createUpdateForm?.querySelector('.btn-update');
    updateBtn?.removeAttribute('disabled');
    updateColorInput?.removeAttribute('disabled');
    updateNameInput?.removeAttribute('disabled');
    updateNameInput.value = carItem!.name.toUpperCase();
    updateColorInput.value = carItem!.color;
    updateNameInput.parentElement?.setAttribute('data-carId', carId.toString());
  }
});

header?.addEventListener('click', (e) => {
  const element = e.target as HTMLDivElement;
  if (element.classList.contains('header-garage-btn')) {
    garageBtn();
  }
  if (element.classList.contains('header-winners-btn')) {
    winnersBtn();
  }
});

async function deleteCar(id: number) {
  const indexElement = store.cars.findIndex((item) => id === item.id);
  console.log(indexElement);
  store.cars.splice(indexElement, 1);
  await getDeleteCar(Number(id));
  await updateGarage();
  garage!.innerHTML = renderCarGarage();
}

async function createNewCar(element: HTMLFormElement): Promise<void> {
  const formData = new FormData(element);
  const name = formData.get('create-name') as string;
  const color = formData.get('create-color') as string;
  const newCar = await createCar({ name, color });
  store.cars.push(newCar);
  element.reset();
  await updateGarage();
  garage!.innerHTML = renderCarGarage();
}

async function editCar(element: HTMLFormElement): Promise<void> {
  const formData = new FormData(element);
  const name = formData.get('update-name') as string;
  const color = formData.get('update-color') as string;
  const idStr = element.getAttribute('data-carId')!;
  const id = Number(idStr);
  const updatedCar = await updateCar({ name, color, id });
  element.reset();
  const updateNameInput = createUpdateForm?.querySelector('input[name="update-name"]') as HTMLInputElement;
  const updateColorInput = createUpdateForm?.querySelector('input[name="update-color"]') as HTMLInputElement;
  const updateBtn = createUpdateForm?.querySelector('.btn-update');
  updateBtn?.setAttribute('disabled', 'true');
  updateColorInput?.setAttribute('disabled', 'true');
  updateNameInput?.setAttribute('disabled', 'true');
  const index = store.cars.findIndex((item) => item.id === updatedCar.id);
  store.cars.splice(index, 1, updatedCar);
  garage!.innerHTML = renderCarGarage();
}

const onGenerateBtnClick = async (event: MouseEvent) => {
  const generateBtn = <HTMLButtonElement>event.target;
  generateBtn.disabled = true;

  const generatedCars = generateRandomCars();

  await Promise.all(generatedCars.map(async (car) => createCar(car)));
  await updateGarage();
  const garage = document.getElementById('garage') as HTMLDivElement;
  garage.innerHTML = renderCarGarage();
  generateBtn.disabled = false;
};
// function renderCarTracks(): void {
// const carsTemplate = store.cars.map((carItem) => {
//   const car = new Car(carItem);
//   return car.createCarTemplate()
// })
// garage!.innerHTML = carsTemplate.join('')
// }

function getDOMElements(): void {
  header = document.getElementById('header');
  garage = document.getElementById('garage');
  createUpdateForm = document.getElementById('forms-container');
}

function garageBtn() {
  const garagePage = document.getElementById('garage-page') as HTMLDivElement;
  const winnersPage = document.getElementById('winners-page') as HTMLDivElement;

  garagePage.style.display = 'block';
  winnersPage.style.display = 'none';
}

async function winnersBtn() {
  const garagePage = document.getElementById('garage-page') as HTMLDivElement;
  const winnersPage = document.getElementById('winners-page') as HTMLDivElement;

  garagePage.style.display = 'none';
  winnersPage.style.display = 'block';
  await updateWinners();
  store.view = View.Winners;
  winnersPage.innerHTML = renderWinners();
}

const onPrevBtnClick = async () => {
  switch (store.view) {
    case View.Garage: {
      store.carsPage -= 1;
      await updateGarage();
      garage!.innerHTML = renderCarGarage();
      break;
    }
    case View.Winners: {
      store.winnersPage -= 1;
      await updateWinners();
      winners!.innerHTML = renderWinners();
      break;
    }
    default:
  }
};

const onNextBtnClick = async () => {
  switch (store.view) {
    case View.Garage: {
      store.carsPage += 1;
      await updateGarage();
      garage!.innerHTML = renderCarGarage();
      break;
    }
    case View.Winners: {
      store.winnersPage += 1;
      await updateWinners();
      winners!.innerHTML = renderWinners();
      break;
    }
    default:
  }
};

const onRaceBtnClick = async (event: MouseEvent) => {
  const raceBtn = <HTMLButtonElement>event.target;
  const winMessage = document.getElementById('win-message') as HTMLElement;

  raceBtn.disabled = true;

  const resetBtn = document.getElementById('reset') as HTMLButtonElement;
  resetBtn.disabled = false;

  const winner = await race(startDriving);
  winMessage.innerHTML = `${winner.name} win for ${winner.time} secs!`;
  winMessage.classList.remove('hidden');
  // await createWinner({id: winner.id , wins: 1, time: winner.time})
  // const winnerCar = await getWinner(winner.id)
  await saveWinner(winner);
  setTimeout(() => {
    winMessage.classList.add('hidden');
  }, 3000);
};

const onResetBtnClick = async (event: MouseEvent) => {
  const resetBtn = <HTMLButtonElement>event.target;

  resetBtn.disabled = true;

  store.cars.map(({ id }) => stopDriving(id));
  const winMessage = document.getElementById('win-message') as HTMLElement;
  winMessage.classList.add('hidden');
  const raceBtn = document.getElementById('race') as HTMLButtonElement;
  raceBtn.disabled = false;
};

share.origin.addEventListener('click', async (event) => {
  const target = <HTMLElement>event.target;
  console.log('CLICK');
  if (target.classList.contains('generate-btn')) {
    console.log('GENERATE');
    onGenerateBtnClick(event);
  } else if (target.classList.contains('race-btn')) {
    console.log('RACE');
    onRaceBtnClick(event);
  } else if (target.classList.contains('reset-btn')) {
    onResetBtnClick(event);
  }
  if (target.classList.contains('prev-button')) {
    onPrevBtnClick();
  }

  if (target.classList.contains('next-button')) {
    onNextBtnClick();
  }

  if (target.classList.contains('table-wins')) {
    setSortOrder(SortBy.Wins);
  } else if (target.classList.contains('table-time')) {
    setSortOrder(SortBy.Time);
  }
});

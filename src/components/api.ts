import { ICar, ICarCreateUpdate, ICarDataMovement } from './car/car';
import { Cars, Winner, Winners } from './types';

const url = 'http://127.0.0.1:3000';

// function getUrlWithParams(source: string, params: Record<string, string>): string {
//   return `${url}/${source}?${new URLSearchParams(params)}`;
// }

export async function getCars (page: number, limit = 7): Promise<Cars> {
  const response = await fetch(`${url}/garage?_page=${page}&_limit=${limit}`, {method: 'GET'})
  // const response = await fetch(getUrlWithParams('garage', { _page, _limit }));
  if (response.status < 300) {
    return{
      items: await response.json(),
      count: response.headers.get('X-Total-Count')
    } 
  }
  throw new Error(response.statusText);
}

export async function getCar (id: number): Promise<ICar> {
  const response = await fetch(`${url}/garage?id=${id}`, {method: 'GET'});
  // const response = await fetch(getUrlWithParams('garage', {id}),{method: 'GET'});
  if(response.status < 300) {
    return response.json()
  }
  throw new Error(response.statusText)
} 

export async function getDataMovement(id: number, status: string): Promise<ICarDataMovement> {
  const response = await fetch(`${url}/engine?id=${id}&status=${status}`, {method: 'PATCH'});
  // const response = await fetch(getUrlWithParams('engine', { id, status }), { method: 'PATCH' });
  if (response.status < 300) {
    return response.json();
  }
  throw new Error(response.statusText);
}

export async function getDeleteCar(id: number): Promise<void> {
  const response = await fetch(`${url}/garage/${id}`, { method: 'DELETE' });
  if (response.status < 300) {
    return response.json();
  }
  throw new Error(response.statusText);
}

export async function createCar({ name, color }: ICarCreateUpdate): Promise<ICar> {
  const response = await fetch(`${url}/garage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, color }),
  });
  if (response.status < 300) {
    return response.json();
  }
  throw new Error(response.statusText);
}

export async function updateCar( {name, color, id}: ICar): Promise<ICar> {
  const response = await fetch(`${url}/garage/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, color }),
  });
  if (response.status < 300) {
    return response.json();
  }
  throw new Error(response.statusText);
}


// export async function getDriveStatus(id: number): Promise<{ success: boolean }> {
//   const res = await fetch(`${url}/engine?id=${id}&status=drive`).catch();
//   return res.status !== 200 ? { success: false } : { ...(await res.json()) };
// }

// export async function getDriveStatus(id: number): Promise<{ success: boolean }> {
//   const response = await fetch(`${url}/engine?id=${id}&status=drive`, {method: 'PATCH'}).catch();
//   if(response.status !== 200) {
//     return {success: false}
//   }
//     return await response.json()
//   };

export async function getDriveStatus(id: number): Promise<{ success: boolean }> {
  try {
    const response = await fetch(`${url}/engine?id=${id}&status=drive`, {method: 'PATCH'});
    return await response.json()
  } catch (err) {
    return {success: false}
  }
  };


export async function getStopEngine(id: number): Promise<ICarDataMovement> {
  const response = await fetch(`${url}/engine?id=${id}&status=stopped`, {method: 'PATCH'});
  if (response.status < 300) {
    return response.json();
  }
  throw new Error(response.statusText);
}

export async function getStartEngine(id: number): Promise<ICarDataMovement> {
  const response = await fetch(`${url}/engine?id=${id}&status=started`, {method: 'PATCH'});
  if (response.status < 300) {
    return response.json();
  }
  throw new Error(response.statusText);
}

const getSortOrder = (sort?: string | null, order?: string | null) => {
  if (sort && order) return `&_sort=${sort}&_order=${order}`;
  return '';
};

export const getWinners = async ({
  page,
  limit = 10,
  sort,
  order,
}: {
  page: number;
  limit?: number;
  sort?: string | null;
  order?: string | null;
}): Promise<Winners> => {
  const response = await fetch(`${url}/winners?_page=${page}&_limit=${limit}${getSortOrder(sort, order)}`, {method: 'GET'});

  const items = await response.json();

  return {items: await Promise.all
    (items.map(async (winner: Winner) => ({
      ...winner, car: await getCar(winner.id)}))),
    count: response.headers.get('X-Total-Count'),
  };
};

export async function getWinner (id: number): Promise<Winner[]> {
  const response = await fetch(`${url}/winners?id=${id}`, {method: 'GET'});
  // const response = await fetch(getUrlWithParams('garage', {id}),{method: 'GET'});
  if(response.status < 300) {
    return response.json()
  }
  throw new Error(response.statusText)
} 

export const getWinnerStatus = async (id: number): Promise<number> => (await fetch(`${url}/winners?id=${id}`)).status;

export const createWinner = async (body: Winner): Promise<void> =>
  (
    await fetch(`${url}/winners`, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
      },
    })
  ).json();

export async function deleteWinner (id: number): Promise<void> {
  return (await fetch(`${url}/winners?id=${id}`, { method: 'DELETE' })).json();
}

export async function updateWinner(id: number, body: Winner): Promise<void>{
  const response = await fetch(`${url}/winners?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify(body),
    headers: {'Content-Type': 'application/json',},
  });
  response.json();
}

export const saveWinner = async ({id, time} : {id: number, time: number}): Promise<void> => {
  const winnerStatus = await getWinnerStatus(id);

  if (winnerStatus === 200) {
    await createWinner({ id, wins: 1, time,});
  } else {
    const winner = await getWinner(id);
    const carWinner = winner[0];
    console.log(winner[0])
    await updateWinner(id, {
      id,
      wins: carWinner.wins + 1,
      time: time < carWinner.time ? time : carWinner.time,
    });
  }
};

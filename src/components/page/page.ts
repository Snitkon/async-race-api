import './page.css';
import '../car/car.css';
import { renderWinners } from '../winners/winners';
import { renderCarGarage } from '../garage/garage';
export const renderPage = (): void => {
 const layout = `
      <header class="header" id="header">
        <img src="https://media.giphy.com/media/AEDD6xjlOxNMgFsUmA/giphy.gif" alt="car_logo">
        <h1 class="title" >Async Race Game</h1>
        <div class="btn_list">
        <button type="button" class="btn header-garage-btn">garage</button>
        <button type="button" class="btn header-winners-btn">winners</button>
        </div>
      </header>
      <main class="page" id="garage-page">
        <div class="forms-container" id="forms-container">
          <form class="form create-form" id="create-form">
            <input class="input" id="create-name" name="create-name" type="text" autocomplete="off" required />
            <input class="color" id="create-color" name="create-color" type="color" value="#ffffff"/>
            <button class="btn btn-create" type="submit">Create</button>
          </form>
          <form class="form update-form" id="update-form">
            <input class="input" id="update-name" name="update-name" type="text" disabled required/>
            <input class="color" id="update-color" name="update-color" type="color" value="#ffffff" disabled/>
            <button class="btn btn-update" id="update-btn" type="submit" disabled >Update</button>
          </form>
        </div>
        <ul class="controls-list">
          <li class="item" ><button class="btn race-btn" id="race">Race</button></li>
          <li class="item" ><button class="btn reset-btn" id="reset" disabled>Reset</button></li>
          <li class="item" ><button class="btn generate-btn" id="generate">Generate</button></li>
        </ul>
        <div id="garage" class="garage">${renderCarGarage()}</div>
        <div>
          <p class="win-message hidden" id="win-message"></p>
        </div>
        </main>
        <div id="winners-page" class="winners-page">${renderWinners()}</div>
      <div class="pagination">
        <button class="btn prev-button" disabled id="prev">←</button>
        <button class="btn next-button" disabled id="next">→</button>
      </div>
  `;
  const carApp = document.createElement('div');
  carApp.innerHTML = layout;
  document.body.appendChild(carApp);
};
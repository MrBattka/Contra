import { Application, Assets, Container, Sprite } from 'pixi.js'
import Game from './Game.js'

const pixiApp = new Application();

await pixiApp.init({ 
    canvas: document.createElement('canvas'),
    width: 1024,
    height: 768,
    backgroundColor: 0x1099bb });

const game = new Game(pixiApp)

document.body.appendChild(pixiApp.canvas);
document.addEventListener("keydown", (key) => game.keyboardProcessor.onKeyDown(key))
document.addEventListener("keyup", (key) => game.keyboardProcessor.onKeyUP(key))

pixiApp.ticker.add(game.update, game)
import { Container, Graphics } from 'pixi.js'

export default class box extends Container{
    type = "box"

    constructor(){
        super()

        const view = new Graphics()

        view.rect(0, 0, 200, 30)
            .stroke({ color: 0x00ff00, width: 2 })
        view.moveTo(0, 0)
        view.lineTo(200, 30)
        view.stroke({ color: 0x00ff00, width: 1 })
        
        this.addChild(view)
    }
}
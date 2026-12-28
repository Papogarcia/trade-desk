/* La oficina de la finca (etapas 0 y 1) en cada <canvas class="farmlive">: la misma pintura y la misma luz que las demás. */
import {mountScene} from './live.js';
export function mountFarmLive(){document.querySelectorAll('canvas.farmlive:not([data-on])').forEach(cv=>{cv.dataset.scene='farm';mountScene(cv)})}

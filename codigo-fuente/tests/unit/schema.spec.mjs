/* schemaVersion: pruebas en Node, sin navegador. */
import {test,expect} from '@playwright/test';import {SCHEMA_VERSION,migrateSlot,migrateGame} from '../../src/core/save/schema.js';
test.beforeEach(({},ti)=>{test.skip(ti.project.name!=='escritorio','no depende del navegador')});
test('una partida sin versión queda en la versión actual sin perder datos',()=>{const s={name:'Ana',day:7,cash:55,xp:300};const m=migrateSlot(s);
 expect(m).toMatchObject({name:'Ana',day:7,cash:55,xp:300,schemaVersion:SCHEMA_VERSION})});
test('una partida de una versión más nueva no se toca',()=>{const s={name:'Ana',schemaVersion:SCHEMA_VERSION+3,extra:1};expect(migrateSlot(s)).toEqual({name:'Ana',schemaVersion:SCHEMA_VERSION+3,extra:1})});
test('valores raros no rompen la migración',()=>{expect(migrateSlot(null)).toBe(null);expect(migrateSlot({schemaVersion:'x'}).schemaVersion).toBe(SCHEMA_VERSION)});
test('el juego completo recibe schemaVersion',()=>{expect(migrateGame({slots:[]}).schemaVersion).toBe(SCHEMA_VERSION)});

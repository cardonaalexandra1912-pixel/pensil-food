import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fechaISO, lunesPorDefecto } from './fechas.js'

test('de lunes a sábado muestra la semana en curso', () => {
  assert.equal(fechaISO(lunesPorDefecto(new Date(2026, 11, 21, 8, 0))), '2026-12-21') // lunes
  assert.equal(fechaISO(lunesPorDefecto(new Date(2026, 11, 24, 12, 0))), '2026-12-21') // jueves
  assert.equal(fechaISO(lunesPorDefecto(new Date(2026, 11, 26, 23, 59))), '2026-12-21') // sábado
})

test('el domingo, desde las 00:00, muestra la semana siguiente', () => {
  assert.equal(fechaISO(lunesPorDefecto(new Date(2026, 11, 27, 0, 0))), '2026-12-28')
  assert.equal(fechaISO(lunesPorDefecto(new Date(2026, 11, 27, 21, 50))), '2026-12-28')
  assert.equal(fechaISO(lunesPorDefecto(new Date(2026, 11, 27, 23, 59))), '2026-12-28')
})

test('el domingo cambia de mes y de año sin problema', () => {
  assert.equal(fechaISO(lunesPorDefecto(new Date(2026, 10, 29, 10, 0))), '2026-11-30')
  assert.equal(fechaISO(lunesPorDefecto(new Date(2027, 0, 3, 10, 0))), '2027-01-04')
})

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUIDE, guideFor } from '../js/core/guide.js';
import { DEFAULT_LIBRARY } from '../js/core/library.js';
import { DEFAULT_ROUTINES } from '../js/core/routines.js';

test('todos los ejercicios de las rutinas por defecto tienen explicación', () => {
  for (const r of DEFAULT_ROUTINES)
    for (const id of r.items) assert.ok(guideFor(id), `falta la explicación de ${id} (${r.name})`);
});

test('cada explicación es de un ejercicio de la biblioteca y tiene músculos, pasos y fallos', () => {
  const ids = new Set(DEFAULT_LIBRARY.map(e => e.id));
  for (const [id, g] of Object.entries(GUIDE)) {
    assert.ok(ids.has(id), `${id} no está en la biblioteca`);
    assert.ok(g.muscles, id);
    assert.ok(g.steps.length > 0 && g.faults.length > 0, id);
  }
});

test('guideFor: null si no hay explicación o no hay id', () => {
  assert.equal(guideFor('c-123'), null);
  assert.equal(guideFor(undefined), null);
});

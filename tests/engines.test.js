import test from 'node:test';import assert from 'node:assert/strict';import {estimateOneRepMax} from '../src/engines/oneRepMax.js';import {solvePlates} from '../src/engines/plateSolver.js';import {generateMesocycle} from '../src/engines/periodizeEngine.js';import {recommendNextLoad} from '../src/engines/autoRegulate.js';
test('1RM engine returns positive consensus',()=>assert.ok(estimateOneRepMax(100,5,8.5).consensus>100));
test('plate solver makes exact symmetric load',()=>assert.equal(solvePlates(145.5).loadedKg,145.5));
test('periodizer returns five weeks',()=>assert.equal(generateMesocycle().weeks.length,5));
test('autoregulation lowers load when RPE overshoots',()=>assert.ok(recommendNextLoad({weightKg:100,targetRpe:8,actualRpe:9.5}).weightKg<100));

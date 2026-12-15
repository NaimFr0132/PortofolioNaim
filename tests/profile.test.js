import assert from 'node:assert/strict';
import test from 'node:test';
import { projects } from '../src/profile.js';
test('project anchors and links are safe and unique',()=>{assert.equal(projects.length,5);assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);for(const p of projects){assert.match(p.id,/^[a-z]+$/);assert.equal(p.nodes.length,3);if(p.url)assert.equal(new URL(p.url).origin,'https://github.com');}});
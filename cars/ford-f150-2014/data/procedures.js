// Reusable blocks of steps: id: { name, safety: ['id'], supplies: ['...'], steps: [{ part, do, tools, specs, stuck, view, motion, removes, fits }] }. Each folder holds those of one kind of work.
import access from './access/procedures.js';
import turbos from './turbos/procedures.js';
import cooling from './cooling/procedures.js';
import service from './service/procedures.js';
import cab from './cab/procedures.js';

export default { ...access, ...turbos, ...cooling, ...service, ...cab };

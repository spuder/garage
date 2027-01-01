// Jobs: id: { name, area, files, part, parts, procedures: ['id', ...], view }. Each folder holds those of one kind of work.
import turbos from './turbos/jobs.js';
import cooling from './cooling/jobs.js';
import service from './service/jobs.js';
import cab from './cab/jobs.js';

export default { ...turbos, ...cooling, ...service, ...cab };

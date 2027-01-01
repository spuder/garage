// Jobs that start with finding the cause, or that come in versions. Rules: docs/checks.md
import turbos from './turbos/checks.js';
import cooling from './cooling/checks.js';

export default { ...turbos, ...cooling };

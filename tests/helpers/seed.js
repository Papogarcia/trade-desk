/* Seeded Math.random (mulberry32) so generated cases are the same on every run.
   The seed comes from window.__SEED, set by the test before the page loads. */
(()=>{let a=(window.__SEED>>>0)||12345;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();
/* Fixed clock when window.__NOW is set (ms), so dates on documents and boards repeat. */
(()=>{if(!window.__NOW)return;const R=Date,base=window.__NOW,t0=R.now();
 class D extends R{constructor(...a){if(a.length)super(...a);else super(base+(R.now()-t0))}static now(){return base+(R.now()-t0)}}
 window.Date=D})();

// The recordings of the later levels are only loaded where they are needed: voice-NAME.js for a fight and voice-after-NAME.js for the scene that follows it.
// LATE = the levels that have them. A file adds to BOSS_SAYS, DOT_THINKS and DOT_BARKS, or to TOLD
"use strict";
const LATE={levels:['basement','feeders','pantry','sheshed','ted','pond','garden','finale','park'],scenes:['arlow','chestnut','chef','luna','goose','prince','ending','epicurus','credits']};
{const id=new URLSearchParams(location.search).get('level'),s=location.search.slice(1).split('&')[0],f=/scene/.test(location.pathname)?LATE.scenes.includes(s)&&'voice-after-'+s:LATE.levels.includes(id)&&'voice-'+id;if(f)document.write(`<script src="${f}.js" onerror="voicesLost=true"><\/script>`)}

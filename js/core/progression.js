// Consejo de progresión ("sube de variante") y récords personales.
import {exKey,exMode} from './library.js';
import {setHasData} from './sessions.js';

// ---- Progresión y récords ----
// Campo que mide el objetivo: segundos en los de tiempo, repeticiones en el resto
const targetField=e=>exMode(e)==='time'?'secs':'reps';

// Todas las series del objetivo hechas y casi todas en el tope del rango: con 3 series o más se
// perdona una por debajo del tope, siempre que siga dentro del rango (p. ej. 15/15/15/11 en 4 × 8-12)
function toppedTarget(e){
  if(!e.target)return false;
  const f=targetField(e);
  const vals=e.sets.filter(s=>setHasData(e,s)).map(s=>parseFloat(s[f])||0);
  if(vals.length<e.target.sets)return false;
  const below=vals.filter(v=>v<e.target.max);
  if(below.length===0)return true;
  return e.target.sets>=3&&below.length===1&&below[0]>=e.target.min;
}

// Consejo de progresión según las dos últimas veces que se hizo el ejercicio con objetivo
// (sessions de más reciente a más antigua). kind: 'up' toca subir, 'near' una vez en el tope.
// fromVariant: la variante a la que se refiere (si hoy ya has cambiado de variante, no aplica).
function progressionHint(libraryId,sessions,libById){
  const hist=[];
  for(const s of sessions){
    for(const e of s.exercises)if(e.libraryId===libraryId&&e.target&&!e.isCardio){hist.push(e);break;}
    if(hist.length===2)break;
  }
  const [last,prev]=hist;
  if(!last||!toppedTarget(last))return null;
  const fromVariant=last.variant||'';
  if(!(prev&&(prev.variant||'')===fromVariant&&toppedTarget(prev)))
    return {kind:'near',fromVariant,text:'La última vez llegaste al tope del rango. Si hoy también, toca subir.'};
  const mode=exMode(last);
  if(mode==='weight')return {kind:'up',fromVariant,text:'Dos sesiones en el tope del rango: sube el peso.'};
  const vs=libById[libraryId]?.variants||[];
  const i=vs.indexOf(last.variant);
  if(i>=0&&i<vs.length-1)return {kind:'up',fromVariant,nextVariant:vs[i+1],text:'Dos sesiones en el tope del rango: pasa a «'+vs[i+1]+'».'};
  return {kind:'up',fromVariant,text:mode==='time'
    ?'Dos sesiones en el tope del rango: sube el tiempo del objetivo.'
    :'Dos sesiones en el tope del rango: añade una serie o lastre.'};
}

// Récords de una sesión frente a las anteriores. Peso: kg máximos en una serie. Peso corporal y tiempo:
// reps o segundos máximos en una serie dentro de la misma variante. La primera vez no cuenta como récord.
function personalRecords(session,prevSessions){
  const out=[];
  session.exercises.forEach(e=>{
    const mode=exMode(e);
    if(mode==='cardio')return;
    const key=exKey(e);
    const field=mode==='weight'?'weight':targetField(e);
    const sameVariant=x=>mode==='weight'||(x.variant||'')===(e.variant||'');
    const best=ex=>Math.max(0,...ex.sets.filter(s=>setHasData(ex,s)).map(s=>parseFloat(s[field])||0));
    let prevBest=0,seen=false;
    prevSessions.forEach(s=>s.exercises.forEach(x=>{
      if(exKey(x)!==key||exMode(x)!==mode||!sameVariant(x))return;
      seen=true;prevBest=Math.max(prevBest,best(x));
    }));
    const cur=best(e);
    if(seen&&prevBest>0&&cur>prevBest){
      const unit=mode==='weight'?' kg':mode==='time'?' s':' reps';
      out.push({id:e.id,name:e.name,variant:mode==='weight'?null:e.variant,value:cur+unit,before:prevBest+unit});
    }
  });
  return out;
}

export {targetField,toppedTarget,progressionHint,personalRecords};

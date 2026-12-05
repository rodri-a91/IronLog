// Rutinas por defecto, objetivos (series × rango) y rutina que toca.

// Rutinas: plantillas de ejercicios (por libraryId) que se cargan de golpe en la sesión.
// targets: objetivo por ejercicio {sets, min, max} (repeticiones, o segundos en los de tiempo). Va en la
// rutina y no en el ejercicio porque el mismo ejercicio puede tener objetivos distintos según el día.
const tgt=(sets,min,max)=>({sets,min,max});

const DEFAULT_ROUTINES=[
  {id:'r-torso-a',name:'Torso A',items:['flexiones','flexiones-pica','fondos-silla','remo-mancuerna','plancha'],
   targets:{'flexiones':tgt(4,8,15),'flexiones-pica':tgt(3,6,10),'fondos-silla':tgt(3,8,12),'remo-mancuerna':tgt(4,8,12),'plancha':tgt(3,30,45)}},
  {id:'r-pierna-a',name:'Pierna A',items:['sentadilla-libre','zancada-atras','puente-gluteo','gemelos','dead-bug'],
   targets:{'sentadilla-libre':tgt(4,15,20),'zancada-atras':tgt(3,8,12),'puente-gluteo':tgt(3,10,12),'gemelos':tgt(3,12,15),'dead-bug':tgt(3,6,10)}},
  {id:'r-torso-b',name:'Torso B',items:['remo-mancuerna','flexiones-cerradas','flexiones-pica','remo-codo-abierto','hollow'],
   targets:{'remo-mancuerna':tgt(4,8,12),'flexiones-cerradas':tgt(3,6,12),'flexiones-pica':tgt(3,6,10),'remo-codo-abierto':tgt(3,10,15),'hollow':tgt(3,20,30)}},
  {id:'r-pierna-b',name:'Pierna B',items:['bulgara','curl-toalla','puente-mancuerna','wall-sit','plancha-lateral'],
   targets:{'bulgara':tgt(3,8,12),'curl-toalla':tgt(3,8,12),'puente-mancuerna':tgt(3,10,15),'wall-sit':tgt(3,40,60),'plancha-lateral':tgt(3,20,30)}},
];

const DEFAULT_ROUTINE_BY_ID=Object.fromEntries(DEFAULT_ROUTINES.map(r=>[r.id,r]));

function validTarget(t){
  return !!t&&Number.isInteger(t.sets)&&t.sets>=1&&t.sets<=20&&Number.isFinite(t.min)&&t.min>=1&&Number.isFinite(t.max)&&t.max>=t.min;
}

// Ejercicios retirados de las rutinas por defecto → su sustituto (la mesa no era estable para el remo
// invertido; la toalla en la puerta se cambia también para usar la mancuerna los dos días; el Y-T-W
// tumbado necesita más suelo libre del que hay en casa; su sustituto, el face pull con toalla, se cambia
// por el remo con codo abierto para aprovechar la mancuerna; el hip thrust en el sofá no cabe con la
// mesa delante y pasa a puente de glúteo en el suelo con la mancuerna)
const REPLACED_IN_DEFAULTS={'remo-mesa':'remo-mancuerna','remo-toalla':'remo-mancuerna','ytw':'remo-codo-abierto','face-pull-toalla':'remo-codo-abierto','hip-thrust-sofa':'puente-mancuerna'};

// En las rutinas por defecto ya guardadas, cambia los ejercicios retirados por su sustituto, con el
// objetivo por defecto del sustituto. Las rutinas propias no se tocan.
function replaceRetired(r){
  const def=DEFAULT_ROUTINE_BY_ID[r.id];
  if(!def||!r.items.some(x=>REPLACED_IN_DEFAULTS[x]))return r;
  const items=[...new Set(r.items.map(x=>REPLACED_IN_DEFAULTS[x]||x))];
  if(!r.targets||typeof r.targets!=='object')return {...r,items};
  const targets={...r.targets};
  for(const [old,nu] of Object.entries(REPLACED_IN_DEFAULTS)){
    if(!(old in targets))continue;
    delete targets[old];
    if(def.targets[nu])targets[nu]=def.targets[nu];
  }
  return {...r,items,targets};
}

// Descarta rutinas mal formadas (p. ej. de una copia editada a mano). Las rutinas por defecto guardadas
// antes de existir los objetivos reciben los de por defecto (sin pisar los que ya se hayan editado).
function sanitizeRoutines(list){
  if(!Array.isArray(list))return DEFAULT_ROUTINES;
  return list.filter(r=>r&&r.id!=null&&typeof r.name==='string'&&Array.isArray(r.items))
    .map(r=>{
      r=replaceRetired({...r,items:r.items.filter(x=>x!=null)});
      const items=r.items;
      const src=r.targets&&typeof r.targets==='object'?r.targets:(DEFAULT_ROUTINE_BY_ID[r.id]?.targets||{});
      const targets=Object.fromEntries(Object.entries(src).filter(([id,t])=>items.includes(id)&&validTarget(t)));
      return {...r,items,targets};
    });
}

// Rutina que toca: la siguiente (en el orden de la lista) a la de la sesión más reciente que se cargó
// desde una rutina que aún existe. Sin historial de rutinas, ninguna.
function nextRoutine(sessions,routines){
  let latest=null;
  for(const s of sessions){
    if(!s.routineId||!routines.some(r=>r.id===s.routineId))continue;
    if(!latest||new Date(s.date)>new Date(latest.date))latest=s;
  }
  if(!latest)return null;
  const i=routines.findIndex(r=>r.id===latest.routineId);
  return routines[(i+1)%routines.length];
}

function fmtTarget(t,mode){return t.sets+' × '+t.min+(t.max!==t.min?'-'+t.max:'')+(mode==='time'?' s':' reps');}

export {tgt,DEFAULT_ROUTINES,DEFAULT_ROUTINE_BY_ID,validTarget,sanitizeRoutines,nextRoutine,fmtTarget};

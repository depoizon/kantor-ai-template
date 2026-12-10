import * as T from '/vendor/three.module.js';
const roster = [{"id": "boss", "name": "demo-node (Atasan)", "role": "Chief Executive", "col": "#f59e0b", "skin": "#f6c9a0", "hair": "#18181b"}, {"id": "manager", "name": "Manager (PM)", "role": "Project Manager", "col": "#d97706", "skin": "#ffd9b8", "hair": "#451a03"}, {"id": "designer", "name": "Agent Desainer", "role": "UI/Doc Architect", "col": "#ec4899", "skin": "#fde4c8", "hair": "#831843"}, {"id": "scholar", "name": "Pencari Jurnal", "role": "Literature Researcher", "col": "#38bdf8", "skin": "#ffd9b8", "hair": "#78350f"}, {"id": "validator", "name": "Validator DOI", "role": "Citation Verifier", "col": "#34d399", "skin": "#e9b98f", "hair": "#111827"}, {"id": "writer", "name": "Penulis Draf", "role": "Draft Writer", "col": "#f43f5e", "skin": "#fbd5c0", "hair": "#4c0519"}, {"id": "paraphraser", "name": "Tim Gaya Bahasa", "role": "Linguist Specialist", "col": "#a855f7", "skin": "#f3cfb3", "hair": "#3b0764"}, {"id": "coder", "name": "IT Engineer", "role": "Software Engineer", "col": "#10b981", "skin": "#d9a477", "hair": "#064e3b"}, {"id": "router9", "name": "Agent 9Router", "role": "OAuth Health Guard", "col": "#0284c7", "skin": "#fed7aa", "hair": "#0c4a6e"}, {"id": "workplace", "name": "Agent Workplace", "role": "Google Suite Hub", "col": "#2563eb", "skin": "#fde68a", "hair": "#1e3a8a"}, {"id": "cybersec", "name": "Cyber Security", "role": "Security Officer", "col": "#dc2626", "skin": "#e2e8f0", "hair": "#0f172a"}, {"id": "auditor", "name": "Satpam QA", "role": "Quality Assurance", "col": "#ef4444", "skin": "#f3c6a5", "hair": "#1e293b"}, {"id": "cleaner", "name": "Agent Cleaning", "role": "Server Janitor", "col": "#84cc16", "skin": "#e7c9a9", "hair": "#3f6212"}, {"id": "parser", "name": "Penerima Dokumen", "role": "Document Ingestion", "col": "#22d3ee", "skin": "#fde4c8", "hair": "#1f2937"}, {"id": "formatter", "name": "Publisher", "role": "Final Document Printer", "col": "#06b6d4", "skin": "#fbd0b0", "hair": "#0e7490"}, {"name": "TikTok Trend", "role": "Trend", "col": "#2a9d8f", "skin": "#eab899", "hair": "#343037"}, {"name": "TikTok Curator", "role": "Curator", "col": "#457b9d", "skin": "#eab899", "hair": "#343037"}, {"name": "TikTok Scriptwriter", "role": "Scriptwriter", "col": "#8876b6", "skin": "#eab899", "hair": "#343037"}, {"name": "TikTok Producer", "role": "Producer", "col": "#b37362", "skin": "#eab899", "hair": "#343037"}, {"name": "TikTok Publisher", "role": "Publisher", "col": "#9b5876", "skin": "#eab899", "hair": "#343037"}];
const byId = id => document.getElementById(id);
const canvas = byId('cv');
const sync = byId('sync-status');
let renderer;
try {
  renderer = new T.WebGLRenderer({canvas, antialias: true});
} catch (error) {
  sync.textContent = 'WebGL tidak tersedia';
  throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setClearColor(0x101925);
const scene = new T.Scene();
scene.add(new T.HemisphereLight(0xd6eaff, 0x5a5045, 2));
const sun = new T.DirectionalLight(0xffeed7, 2);
sun.position.set(4, 18, 8);
scene.add(sun);
const camera = new T.PerspectiveCamera(39, 1, .1, 180);
const target = new T.Vector3();
let yaw = .31, pitch = .16, zoom = 1, auto = true;
const cube = new T.BoxGeometry(1, 1, 1);
const sphere = new T.SphereGeometry(1, 12, 8);
const materials = new Map();
function mesh(geometry, color, size, position, parent = scene) {
  if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({color}));
  const object = new T.Mesh(geometry, materials.get(color));
  object.scale.set(...size);
  object.position.set(...position);
  parent.add(object);
  return object;
}
const box = (color, size, position, parent) => mesh(cube, color, size, position, parent);
function labelTexture(text, background = '#172938') {
  const surface = document.createElement('canvas');
  surface.width = 512;
  surface.height = 96;
  const ink = surface.getContext('2d');
  ink.fillStyle = background;
  ink.fillRect(0, 0, 512, 96);
  ink.fillStyle = '#ffffff';
  ink.font = text==='Kantor AI' ? '800 68px sans-serif' : 'bold 37px sans-serif';
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  ink.fillText(text, 256, 48, 480);
  const map = new T.CanvasTexture(surface);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
function badge(text, width, background) {
  const sprite = new T.Sprite(new T.SpriteMaterial({map:labelTexture(text,background)}));
  sprite.scale.set(width, width * .1875, 1);
  return sprite;
}
const floors = [
  ['Lobi & Penerimaan', 0x647a88, ['parser','cleaner']],
  ['Infrastruktur & Keamanan', 0x346371, ['router9','cybersec','auditor']],
  ['Teknologi & Integrasi', 0x426b7d, ['coder','workplace']],
  ['Riset & Validasi Data', 0x776145, ['scholar','validator']],
  ['Studio Desain', 0x795677, ['designer']],
  ['Penulisan & Publikasi', 0x627186, ['writer','paraphraser','formatter']],
  ['Riset Konten & Naskah', 0x477e79, ['TikTok Trend','TikTok Curator','TikTok Scriptwriter']],
  ['Studio Video', 0x476d5b, ['TikTok Producer','TikTok Publisher']],
  ['Koordinasi Hermes', 0x596583, ['manager']],
  ['Direksi', 0x85644f, ['boss']],
];
const suiteNames = [
  ['Resepsionis','Ruang istirahat'],['Ruang server','Pusat keamanan'],
  ['Lab rekayasa','Pusat integrasi'],['Perpustakaan','Lab validasi'],
  ['Studio desain','Galeri prototipe'],['Ruang redaksi','Produksi dokumen'],
  ['Riset tren','Ruang naskah'],['Studio rekam','Ruang penyuntingan'],
  ['Ruang koordinasi','Ruang briefing'],['Kantor direksi','Ruang tamu eksekutif'],
];
const upholstery=[0x327883,0x2e5965,0x426e8d,0x866548,0x805575,0x555b82,0x47785f,0x476c63,0x5c597c,0x936946];
const avatarScale=.87;
function bedLocation(i,side,extra=false) {
  const style=layouts[i][side][0];
  return {x:side===0?-11.45:extra?9.35:11.45,z:4.88+(i%2)*.27,angle:Math.PI/2,
    length:style==='compact'?2.69:style==='executive'?3.43:3.11,
    width:style==='executive'?1.53:style==='console'?1.1:1.23,
    rise:style==='compact'?.18:.33};
}
function leisureSpots(i,slot,workSeat) {
  const side=slot===0?0:1;
  const bed=bedLocation(i,side,slot===2);
  const [, , ,x,z,angle]=layouts[i][side];
  const sofa=atSeatOffset(x,z,angle,slot===2?.51:-.42,-.47);
  return {
    sleep:{point:new T.Vector3(bed.x,.07,bed.z),facing:bed.angle-Math.PI/2,
      bodyY:(bed.rise+.52-.07)/avatarScale,bodyZ:1.62-bed.length*.32/avatarScale,
      pillowZ:-bed.length*.32/avatarScale},
    lounge:{point:sofa,facing:angle},
    tv:{point:sofa,facing:angle},
    game:{point:workSeat,facing:seatPosition(i,slot).angle+Math.PI},
  };
}
function atSeatOffset(x,z,angle,dx,dz) {
  return new T.Vector3(x+dx*Math.cos(angle)+dz*Math.sin(angle),.07,z-dx*Math.sin(angle)+dz*Math.cos(angle));
}
const leisureModes=['sleep','game','tv','lounge'];
const leisureNames={sleep:'Tidur',game:'Main game',tv:'Nonton TV',lounge:'Istirahat'};

function fixedSign(text,w,h,at,parent,background='#182d3b') {
  const map=labelTexture(text,background);
  const board=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}));
  board.position.set(...at);
  parent.add(board);
}
// Each wing defines desk style, desk depth, seat angle, lounge position/angle and bed position.
const layouts=[
  [['counter',-2.3,0,-9.3,1.5,Math.PI/2,-6.1,5.4],['compact',-2.1,-.25,9.1,1.5,-Math.PI/2,9.3,5.8]],
  [['dual',-1.7,.23,-10,1.4,0,-6.0,5.65],['console',-2.6,-.12,5.7,1.55,Math.PI,10.05,5.45]],
  [['bench',-2.7,-.34,-6.1,1.65,Math.PI/2,-10,5.6],['dual',-1.8,.14,9.9,1.1,Math.PI,6.0,5.6]],
  [['reading',-2.0,.27,-9.9,1.45,-Math.PI/2,-6.1,5.5],['compact',-3.15,-.33,6.5,1.25,0,9.65,5.6]],
  [['studio',-2.6,-.22,-6.0,1.25,Math.PI,-9.8,5.6],['bench',-1.9,.28,9.8,1.25,Math.PI/2,6.0,5.45]],
  [['reading',-2.65,.12,-9.65,1.4,Math.PI/2,-6.0,5.4],['counter',-2.05,-.15,6.0,1.75,Math.PI,9.8,5.55]],
  [['console',-2.3,-.32,-6.0,1.55,-Math.PI/2,-9.75,5.65],['studio',-2.75,.12,9.75,1.25,0,6.05,5.4]],
  [['bench',-1.75,.26,-9.8,1.4,Math.PI,-5.85,5.6],['dual',-2.75,-.29,6.2,1.45,-Math.PI/2,10.0,5.65]],
  [['console',-2.65,-.19,-6.1,1.55,0,-9.9,5.4],['reading',-1.8,.28,9.75,1.5,Math.PI/2,6.1,5.55]],
  [['executive',-2.1,.34,-9.9,1.2,-Math.PI/2,-6.2,5.6],['executive',-3.0,-.24,6.1,1.6,Math.PI,9.85,5.5]],
];
function atAngle(x,z,angle,parent) {
  const group=new T.Group();
  group.position.set(x,0,z);
  group.rotation.y=angle;
  parent.add(group);
  return group;
}
function seatPosition(i,slot) {
  const side=slot===0?0:1;
  const [style,z,angle]=layouts[i][side];
  const leftX=[-6.1,-9.2,-7.2,-8.8,-5.9,-8.5,-9.3,-6.3,-8.2,-9.15];
  const rightX=[6.15,7.15,9.05,6.1,8.8,6.5,6.1,8.8,8.5,7.1];
  const depth=[0,-.65,.6,-.5,.8,0,-.55,.6,-.2,.45][i];
  const x=slot===0?leftX[i]:slot===1?rightX[i]:10.25;
  return {style,angle,x,z:z+depth+(slot===2?.45:0)};
}
function workstation(x, z, angle, level, color, name, style) {
  const group=atAngle(x,z,angle,level);
  const part=(c,s,p)=>box(c,s,p,group);
  const width=style==='compact'?1.53:style==='executive'?2.85:style==='bench'?2.63:2.18;
  const desktop=style==='executive'?0x876344:style==='bench'?0x8295a4:color;
  part(desktop,[width,.13,.93],[0,.86,-1.02]);
  if (['counter','console','executive'].includes(style)) {
    part(desktop,[width-.13,.69,.19],[0,.44,-1.4]);
    part(0x354657,[.48,.67,.61],[width*.31,.39,-1.05]);
  } else {
    for (const side of [-1,1]) part(0x354657,[.14,.77,.66],[side*(width*.42),.42,-1.02]);
  }
  if(style==='studio') part(desktop,[.59,.13,1.61],[-width*.39,.86,-.62]);
  const offsets=style==='dual'||style==='console'?[-.44,.44]:[0];
  for (const offset of offsets) {
    const portrait=style==='studio';
    const w=portrait?.56:style==='executive'?1.08:.82;
    const h=portrait?.64:style==='console'?.37:.46;
    part(0x283744,[.10,.20,.10],[offset,1.01,-1.19]);
    part(0x1b2833,[w,h,.105],[offset,1.14+h*.35,-1.24]);
    part(style==='reading'?0xb7c8aa:0x78c9d5,[w-.09,h-.075,.02],[offset,1.14+h*.35,-1.181]);
  }
  part(0x334b58,[.57,.045,.22],[0,.952,-.75]);
  if (style==='bench'||style==='dual') part(0x344550,[.29,.58,.45],[width*.34,.36,-1.06]);
  if (style==='reading') part(0xc1a27e,[.46,.075,.32],[-.61,.96,-.83]);
  if (style==='studio') part(0x8a718d,[.48,.065,.35],[.55,.96,-.83]);
  const seatColor=style==='executive'?0x745744:style==='studio'?0x735777:style==='bench'?0x3f6378:0x344e61;
  const back=style==='executive'?.86:style==='console'?.72:style==='compact'?.38:.55;
  part(seatColor,[.72,.15,.66],[0,.49,0]);
  part(seatColor,[.69,back,.15],[0,.52+back*.5,.31]);
  if (style==='executive'||style==='studio'||style==='console') {
    for (const side of [-1,1]) part(seatColor,[.10,.17,.47],[side*.39,.70,.015]);
    part(0x293846,[.13,.37,.13],[0,.25,0]);
    part(0x293846,[.66,.09,.20],[0,.1,0]);
  } else for (const side of [-1,1]) part(0x293846,[.09,.4,.42],[side*.28,.23,0]);
  const plaque=atAngle(x,-7.05,0,level);
  box(0x395667,[2.14,.35,.12],[0,2.49,0],plaque);
  fixedSign(name,2.1,.34,[0,2.49,.063],plaque);
}

function bedroom({x,z,angle,length,width,rise},group,color,style) {
  const nook=atAngle(x,z,angle,group);
  const frame=style==='executive'?0x6f4b37:style==='bench'?0x526875:0x655248;
  box(frame,[length,.26,width],[0,rise,0],nook);
  box(0xc0b7ad,[length-.15,.19,width-.08],[0,rise+.21,0],nook);
  box(color,[length*.63,.10,width-.12],[-length*.145,rise+.35,0],nook);
  box(0xe1dfd9,[.61,.13,width*.64],[length*.32,rise+.36,0],nook);
  box(frame,[.15,style==='executive'?1.12:.72,width],[length*.49,.49,0],nook);
  if (style==='studio'||style==='reading') box(frame,[length,.45,.11],[0,.52,-width*.47],nook);
  if (style==='bench'||style==='dual') for (const dx of [-.9,.9]) box(0x344550,[.12,.29,.47],[dx,.14,0],nook);
  box(0x876b56,[.5,.49,.54],[length*.41,.29,-width*.78],nook);
}
function mediaCorner(x,z,angle,group,color,style) {
  const zone=atAngle(x,z,angle,group);
  box(color,[3.4,.045,2.5],[0,.095,.37],zone);
  if (style==='executive'||style==='console'||style==='counter') {
    lounge(0,-.48,zone,color);
    box(color,[.83,.44,1.32],[-.93,.32,.23],zone);
  } else if (style==='compact'||style==='bench') {
    for (const dx of [-.73,.73]) {
      box(color,[.86,.42,.73],[dx,.34,-.48],zone);
      box(color,[.86,.63,.17],[dx,.6,-.83],zone);
    }
    box(0x8a6c57,[1.14,.15,.61],[0,.45,.43],zone);
  } else {
    lounge(0,-.48,zone,color);
    if (style==='reading') box(0x775b45,[.48,.55,.54],[1.49,.31,-.49],zone);
  }
  const screen=style==='studio'||style==='executive'?1.98:1.48;
  const y=style==='console'||style==='studio'?1.34:.99;
  box(0x806b57,[2.03,.49,.43],[0,.28,1.66],zone);
  box(0x202a35,[screen,.89,.13],[0,y,1.68],zone);
  box(0x547f8a,[screen-.13,.74,.04],[0,y,1.60],zone);
}
function backWall(i,side,x,group,color) {
  const prop=(c,s,at)=>box(c,s,at,group);
  const shelf=(cx,z)=>{
    prop(0x5d4739,[2.8,2.15,.52],[cx,1.13,z]);
    for(let n=0;n<12;n++) prop([color,0xb7a376,0x70939e][n%3],[.22,.44,.27],[cx-1+n%6*.39,.67+Math.floor(n/6)*.8,z+.22]);
  };
  if (i===1 || i===2&&side===1) {
    for(const dx of [-2.35,-.85,.65,2.15]) {
      prop(0x202a36,[1.26,2.05,.87],[x+dx,1.16,-5.68]);
      for(let row=0;row<4;row++) {
        prop(0x3f5464,[.95,.17,.055],[x+dx,.6+row*.36,-5.22]);
        prop(row%2?0x7edfb1:0x5fc4eb,[.21,.058,.025],[x+dx+.29,.6+row*.36,-5.178]);
      }
    }
    prop(0x799baa,[6.2,.065,.09],[x,2.26,-5.38]);
  } else if(i===3 || i===5&&side===0) {
    shelf(x-1.75,-5.75); shelf(x+1.65,-5.75);
  } else if(i===7&&side===0) {
    prop(0x4e986e,[5.65,2.05,.13],[x,1.26,-5.67]);
    for(const dx of [-2.5,2.5]) {
      prop(0x343d4b,[.13,1.53,.13],[x+dx,.83,-4.5]);
      prop(0xe1d7ae,[.62,.39,.11],[x+dx,1.63,-4.5]);
    }
  } else if(i===4 || i===6 || i===8) {
    prop(0x3b4154,[5.1,1.45,.18],[x,1.42,-5.75]);
    for(let n=0;n<5;n++) prop([color,0xb29bb9,0x96adb8][n%3],[.72,.54+n%2*.26,.05],[x-1.7+n*.84,1.43,-5.63]);
  } else {
    prop(color,[4.9,.83,.69],[x,.49,-5.85]);
    for(const dx of [-1.54,0,1.54]) prop(0xb6a391,[.12,.41,.05],[x+dx,.54,-5.48]);
    prop(0x425366,[3.3,.72,.1],[x,1.78,-6.15]);
  }
}
function specialty(i,side,x,group) {
  const kit=(c,s,dx,y,z)=>box(c,s,[x+dx,y,z],group);
  if(i===0&&side===0) {
    kit(0x9b7758,[3.6,.86,1],0,.46,-4.25);
    kit(0x314557,[.5,.43,.16],-.76,1.03,-4.22);
    kit(0x80a9ae,[.41,.31,.03],-.76,1.03,-4.13);
  } else if(i===1&&side===1) {
    kit(0x434b56,[.86,1.22,.63],3.95,.68,-3.87);
    kit(0x87959e,[.61,.89,.05],3.95,.68,-3.53);
    kit(0x243342,[.17,.21,.028],4.12,.77,-3.49);
  } else if(i===2&&side===0) {
    kit(0x486577,[2.9,.76,.92],3.15,.45,-4.25);
    for(const dx of [2.37,3.1,3.83]) kit(0x88a5a4,[.44,.13,.48],dx,.92,-4.24);
  } else if(i===3&&side===1) {
    kit(0x5d7780,[2.37,.09,.89],3.4,.88,-4.2);
    kit(0xb2b39f,[1.17,.06,.49],3.4,.96,-4.13);
    kit(0x576c74,[.29,.53,.19],3.15,1.18,-4.34);
  } else if(i===4&&side===1) {
    for (const dx of [2.55,3.9]) {
      kit(0x54425c,[.74,.74,.72],dx,.4,-3.82);
      kit(0xc09fbd,[.43,.31,.46],dx,.92,-3.82);
    }
  } else if(i===5&&side===1) {
    kit(0x3b495b,[1.46,.92,.83],3.51,.53,-4.2);
    kit(0xc5c1b5,[.87,.05,.62],3.51,1.02,-4.25);
  } else if(i===6&&side===0) {
    kit(0x345c54,[2.48,.76,.10],-3.25,1.59,-4.52);
    for(const dx of [-3.95,-3.5,-3.05,-2.6]) kit(0x9bc7ae,[.19,.24,.04],dx,1.62,-4.45);
  } else if(i===7&&side===0) {
    kit(0x313e48,[.13,1.34,.13],3.5,.75,-3.87);
    kit(0x243440,[.51,.33,.44],3.5,1.54,-3.87);
    kit(0x70a09e,[.20,.19,.07],3.5,1.54,-4.13);
  } else if(i===8&&side===1) {
    kit(0x96826e,[3.13,.14,1.23],2.62,.77,-4.33);
    kit(0x465b68,[.72,.64,.67],2.62,.41,-4.33);
  } else if(i===9&&side===1) {
    kit(0x8d6e51,[2.54,.82,.58],3.19,.49,-4.79);
    kit(0xb5a082,[.50,.31,.48],3.19,1.06,-4.79);
  }
}

function roomPlaque(name, floor, x, color, level) {
  // This header sits inside the facade and is joined to the floor slab above.
  const y=2.87, z=6.43, w=7.15, h=.63;
  box(0x52616a,[w,.28,.29],[x,3.19,z],level);
  box(0x172c37,[w,h,.26],[x,y,z],level);
  box(color,[w-.16,.052,.035],[x,y-h/2+.047,z+.145],level);
  const surface=document.createElement('canvas');
  surface.width=1024;
  surface.height=96;
  const ink=surface.getContext('2d');
  ink.fillStyle='#162b36';
  ink.fillRect(0,0,1024,96);
  ink.fillStyle='#b6d4e1';
  ink.font='700 52px system-ui,sans-serif';
  ink.textBaseline='middle';
  const number=String(floor).padStart(2,'0');
  const numberWidth=ink.measureText(number).width;
  const numberFont=ink.font;
  const nameFont='750 70px system-ui,sans-serif';
  ink.font=nameFont;
  const nameWidth=Math.min(855,ink.measureText(name).width);
  const start=(1024-numberWidth-53-nameWidth)/2;
  ink.font=numberFont;
  ink.fillText(number,start,46);
  ink.fillRect(start+numberWidth+24,19,3,52);
  ink.fillStyle='#f5fbff';
  ink.font=nameFont;
  ink.fillText(name,start+numberWidth+53,46,nameWidth);
  const map=new T.CanvasTexture(surface);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  const panel=new T.Mesh(new T.PlaneGeometry(w-.16,h-.10),new T.MeshBasicMaterial({map,toneMapped:false}));
  panel.position.set(x,y+.022,z+.134);
  level.add(panel);
}
function fitOut(i, level) {
  const color=upholstery[i];
  for(const [side,x] of [-7.55,7.55].entries()) {
    const dividerX=side===0?-12.62:12.62;
    box(0x304556,[.14,1.15,4.5],[dividerX,.68,3.25],level);
    roomPlaque(suiteNames[i][side],i+1,x,color,level);
    backWall(i,side,x,level,color);
    specialty(i,side,x,level);
    const [style,seatZ,angle,loungeX,loungeZ,loungeAngle]=layouts[i][side];
    mediaCorner(loungeX,loungeZ,loungeAngle,level,color,style);
    const keys=floors[i][2];
    bedroom(bedLocation(i,side),level,color,style);
    if(side===1&&keys[2]) bedroom(bedLocation(i,side,true),level,color,style);
    const slots=side===0?[0]:[1,2];
    let furnished=false;
    for(const slot of slots) {
      if (!keys[slot]) continue;
      const key=keys[slot];
      const agent=roster.find(item=>(item.id||item.name)===key);
      const seat=seatPosition(i,slot);
      workstation(seat.x,seat.z,seat.angle,level,color,agent.name,seat.style);
      furnished=true;
    }
    if (!furnished) workstation(x,seatZ,angle,level,color,'Meja bersama',style);
  }
}

const story = 3.45;
const levels = floors.map(() => new T.Group());
const building = new T.Group();
scene.add(building);
const glass = new T.MeshStandardMaterial({color: 0x62b6c3, transparent: true, opacity: .26, depthWrite: false, roughness: .18});
function pane(size, position, parent) {
  const panel = new T.Mesh(cube, glass);
  panel.scale.set(...size);
  panel.position.set(...position);
  parent.add(panel);
}
function plant(x,y,z,parent) {
  box(0x9a7455,[.63,.56,.63],[x,y+.28,z],parent);
  box(0x534136,[.13,.85,.13],[x,y+.69,z],parent);
  for (const [dx,dy,dz] of [[0,1.32,0],[-.25,1.12,.12],[.24,1.18,-.14]]) {
    mesh(sphere,dy>1.2?0x70a452:0x427a56,[.43,.52,.42],[x+dx,y+dy,z+dz],parent);
  }
}
function desk(x,z,parent,color=0x8a684d) {
  box(color,[2.15,.15,.95],[x,.86,z],parent);
  for (const dx of [-.85,.85]) box(0x263542,[.14,.8,.72],[x+dx,.42,z],parent);
  box(0x223847,[.91,.51,.12],[x,1.23,z-.19],parent);
  box(0x72c1cd,[.78,.38,.025],[x,1.23,z-.12],parent);
  box(0x354854,[.6,.06,.24],[x,.97,z+.18],parent);
  box(0x334653,[.62,.16,.58],[x,.51,z+.95],parent);
  box(0x334653,[.62,.46,.12],[x,.73,z+1.2],parent);
}
function lounge(x,z,parent,color) {
  box(color,[2.65,.46,.9],[x,.32,z],parent);
  box(color,[2.65,.68,.19],[x,.66,z-.41],parent);
  for (const dx of [-1.23,1.23]) box(color,[.19,.42,.87],[x+dx,.62,z],parent);
  box(0xa58665,[1.25,.16,.65],[x,.42,z+1.25],parent);
  box(0x52616a,[1.05,.06,.48],[x,.1,z+1.25],parent);
}
const grounds = new T.Group();
building.add(grounds);
box(0x343d4b,[32,.58,19],[0,-.34,0],grounds);
for (const x of [-13.7,13.7]) for (const z of [-7.7,7.7]) plant(x,0,z,grounds);
for (const [i,[name,color]] of floors.entries()) {
  const level = levels[i];
  level.position.y = i * story;
  building.add(level);
  box(0x8495a2,[27,.24,15],[0,-.1,0],level);
  box(0x4e6272,[27,.13,.29],[0,.11,7.48],level);
  box(0x2d4050,[26.5,2.81,.23],[0,1.49,-7.25],level);
  box(0x283746,[3.85,.08,13],[0,.03,0],level);
  for (const x of [-7.55,7.55]) {
    box(color,[10.65,.08,13],[x,.033,0],level);
    box(0x405568,[10.5,.13,.28],[x,3.25,-5.85],level);
    box(0xffd49a,[7.4,.065,.1],[x,3.17,-3.2],level);
    if ((i===0||i===4||i===9)&&x<0) plant(x-4.2,.08,-4.8,level);
  }
  for (const x of [-13.1,-2.05,2.05,13.1]) {
    box(0x3d5366,[.19,3.26,.24],[x,1.66,7.14],level);
    box(0x4e697b,[.19,3.26,.24],[x,1.66,-7.12],level);
  }
  for (const x of [-13.17,13.17]) {
    pane([.055,2.84,11.9],[x,1.61,-.7],level);
    for (const z of [-6.6,-3.35,0,3.35,5.3]) box(0x587a8d,[.13,3.12,.1],[x,1.6,z],level);
  }
  for (const x of [-1.7,1.7]) pane([.045,1.02,10],[x,.57,-1.2],level);
  for (const x of [-1.43,1.43]) box(0x4f7387,[.13,3.25,.15],[x,1.63,5.88],level);
  box(0x253747,[1.76,2.71,.13],[0,1.36,-6.9],level);
  pane([1.63,2.48,.08],[0,1.33,-6.79],level);
  box(0x79baca,[.035,2.46,.035],[0,1.3,-6.72],level);
  box(0x476176,[3.9,.35,.25],[0,2.86,6.9],level);
  fixedSign(String(i+1).padStart(2,'0')+' · '+name,3.8,.35,[0,2.86,7.03],level);
  fitOut(i,level);
}
const roof = new T.Group();
roof.position.y = story*floors.length;
building.add(roof);
box(0x657d73,[27,.24,15],[0,-.08,0],roof);
box(0x477759,[9,.1,11],[-6.5,.08,0],roof);
box(0x477759,[9,.1,11],[6.5,.08,0],roof);
for (const x of [-10,-5,5,10]) plant(x,.07,x<0?4.8:-4.8,roof);
for (const x of [-10,-5,5,10]) box(0x9a785c,[.16,2.4,.16],[x,1.25,-2],roof);
for (const z of [-3,-2.4,-1.8,-1.2]) {
  for (const x of [-7.5,7.5]) box(0xb09472,[5.25,.12,.15],[x,2.45,z],roof);
}
box(0x345364,[10.6,1.8,.24],[0,1.03,7.48],roof);
for (const x of [-4.9,4.9]) box(0x496c7c,[.2,1.8,.48],[x,.99,7.23],roof);
fixedSign('Kantor AI',10.25,1.67,[0,1.04,7.607],roof,'#143d52');
// Galvanized rooftop truss and red obstruction beacon.
const mast=new T.Group();
mast.position.set(11.5,.06,5.45);
roof.add(mast);
box(0x35424c,[1.17,.19,1.17],[0,.10,0],mast);
const mastCorners=[[-.37,-.37],[.37,-.37],[.37,.37],[-.37,.37]];
const steel=0x8fa6b6;
const vertical=new T.Vector3(0,1,0);
function mastBar([x0,z0],y0,[x1,z1],y1,width) {
  const span=new T.Vector3(x1-x0,y1-y0,z1-z0);
  const brace=box(steel,[width,span.length(),width],[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],mast);
  brace.quaternion.setFromUnitVectors(vertical,span.normalize());
}
for(const [i,corner] of mastCorners.entries()) {
  const next=mastCorners[(i+1)%4];
  mastBar(corner,.18,corner,2.83,.105);
  for(let bay=0;bay<3;bay++) {
    const lo=.20+bay*.86, hi=lo+.86;
    mastBar(corner,lo,next,lo,.064);
    mastBar(corner,lo,next,hi,.054);
    mastBar(next,lo,corner,hi,.054);
  }
  mastBar(corner,2.78,next,2.78,.076);
}
box(0x465866,[.94,.13,.94],[0,2.83,0],mast);
box(0x293946,[.48,.22,.48],[0,2.99,0],mast);
const beaconMaterial=new T.MeshBasicMaterial({color:0x842220,toneMapped:false});
const beacon=new T.Mesh(new T.SphereGeometry(.29,20,12,0,Math.PI*2,0,Math.PI/2),beaconMaterial);
beacon.position.y=3.10;
mast.add(beacon);
const flareCanvas=document.createElement('canvas');
flareCanvas.width=flareCanvas.height=64;
const flareInk=flareCanvas.getContext('2d');
const flareGradient=flareInk.createRadialGradient(32,32,1,32,32,32);
flareGradient.addColorStop(0,'rgba(255,108,72,.85)');
flareGradient.addColorStop(.30,'rgba(255,38,24,.44)');
flareGradient.addColorStop(1,'rgba(255,10,0,0)');
flareInk.fillStyle=flareGradient;
flareInk.fillRect(0,0,64,64);
const flareMap=new T.CanvasTexture(flareCanvas);
flareMap.colorSpace=T.SRGBColorSpace;
const flare=new T.Sprite(new T.SpriteMaterial({map:flareMap,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));
flare.position.y=3.23;
flare.scale.set(2.15,2.15,1);
mast.add(flare);
function updateRoofBeacon(ms) {
  const phase=ms%3000;
  const strength=phase<560?Math.sin(Math.PI*phase/560):0;
  beaconMaterial.color.setHex(strength>.07?0xff342b:0x842220);
  flare.material.opacity=strength*.92;
}
fixedSign('Kantor AI',5.5,.59,[0,2.38,7.64],levels[0],'#143d52');
box(0x345364,[5.65,.66,.24],[0,2.38,7.51],levels[0]);
function batchFurniture(group) {
  for (const geometry of [cube,sphere]) {
    const batches=new Map();
    for (const child of group.children) {
      if (child.geometry!==geometry||child.material.transparent) continue;
      if (!batches.has(child.material)) batches.set(child.material,[]);
      batches.get(child.material).push(child);
    }
    for (const [material,items] of batches) {
      if (items.length<3) continue;
      const instances=new T.InstancedMesh(geometry,material,items.length);
      items.forEach((item,index)=>{
        item.updateMatrix();
        instances.setMatrixAt(index,item.matrix);
        group.remove(item);
      });
      group.add(instances);
    }
  }
}
for (const group of [...levels,roof,grounds]) batchFurniture(group);

let selectedAgent=null;
function selectAgent(person) {
  selectedAgent=person;
  for(const agent of people) {
    agent.row.setAttribute('aria-pressed',String(agent===person));
    agent.row.style.outline=agent===person?'1px solid #79d7ef':'';
    agent.row.style.outlineOffset='-2px';
  }
}
const scenery=[...levels,roof,grounds].filter(Boolean).flatMap(group=>group.children.flatMap(child=>child.isMesh?[child]:child.children.filter(mesh=>mesh.isMesh)));
const activityHud=document.createElement('div');
activityHud.hidden=true;
activityHud.setAttribute('role','status');
activityHud.style.cssText='position:absolute;top:10px;left:10px;right:10px;max-width:33rem;z-index:19;padding:9px 12px;border-radius:8px;background:#122c3ee8;color:#d7f4ff;font-size:12px;pointer-events:none';
byId('stage').append(activityHud);
const voiceButton=document.createElement('button');
voiceButton.type='button';
voiceButton.className='ctrl-btn';
voiceButton.textContent='Suara: OFF';
voiceButton.setAttribute('aria-pressed','false');
let voice=false;
const workDialog=[["Aku sudah merangkum bagian ini. Bisa kamu lanjutkan?","Bisa. Aku baca rangkumannya dulu, lalu mulai."],["Drafnya sudah siap. Tolong lihat bagian yang perlu dicek.","Oke. Aku catat kalau ada bagian yang perlu direvisi."],["Ini hasil tahapku. Kalau ada yang kurang jelas, kabari aku.","Sudah kuterima. Aku cek detailnya satu per satu."],["Aku sudah rapikan hasilnya. Sekarang giliranmu.","Siap. Aku lanjutkan dari hasil yang kamu bawa."]];
const casualDialog=[["Sudah sempat istirahat hari ini?","Baru saja. Enak juga rehat sebentar."],["Gimana kalau kita nonton sebentar?","Boleh. Satu episode pendek saja, ya."],["Aku baru coba game itu. Lumayan seru.","Nanti ajarin aku mainnya, ya."]];
let workDialogIndex=Math.floor(Math.random()*workDialog.length);
let casualDialogIndex=Math.floor(Math.random()*casualDialog.length);
const officeAudio=new Audio();
officeAudio.preload='auto';
byId('stage').querySelector('.ctrl-bar').append(voiceButton);
voiceButton.addEventListener('click',()=>{
  voice=!voice;
  voiceButton.textContent=voice?'Suara: ON':'Suara: OFF';
  voiceButton.setAttribute('aria-pressed',String(voice));
  if(!voice) officeAudio.pause();
  else if(conversation) speakDialog(conversation);
});
function speakDialog(dialog) {
  const turn=dialog.speaker===dialog.from?0:1;
  const index=(dialog.casual?workDialog.length*2:0)+dialog.variant*2+turn;
  officeAudio.src='/office-dialog-'+index+'.wav';
  officeAudio.play().catch(()=>{});
}
let lastLine='';
let lastVoiceWasCasual=false;
function showActivity(traveler,person) {
  let line='';
  if(conversation) {
    const dialog=conversation;
    const words=(dialog.casual?casualDialog:workDialog)[dialog.variant];
    line=dialog.speaker.agent.name+' · '+words[dialog.speaker===dialog.from?0:1];
  } else if(traveler&&flight) {
    const onLift=Math.abs(traveler.figure.position.x)<.85&&traveler.figure.position.z>4.9;
    line=traveler.agent.name+(onLift?' · Lift lantai '+(1+Math.round(lift.position.y/story)):' · Menuju rekan kerja / kembali ke meja');
  } else if(person?.active) line=person.agent.name+' · Sedang bekerja';
  if(line===lastLine) return;
  lastLine=line;
  activityHud.textContent=line;
  activityHud.hidden=!line;
  if(lastVoiceWasCasual&&!conversation&&person?.active) officeAudio.pause();
  lastVoiceWasCasual=Boolean(conversation?.casual);
  if(voice&&conversation) speakDialog(conversation);
}
const glowCanvas=document.createElement('canvas');
glowCanvas.width=glowCanvas.height=96;
const glowInk=glowCanvas.getContext('2d');
const glowGradient=glowInk.createRadialGradient(48,48,3,48,48,48);
glowGradient.addColorStop(0,'rgba(255,210,106,.75)');
glowGradient.addColorStop(.47,'rgba(255,177,48,.38)');
glowGradient.addColorStop(1,'rgba(255,151,24,0)');
glowInk.fillStyle=glowGradient;
glowInk.fillRect(0,0,96,96);
const glowMap=new T.CanvasTexture(glowCanvas);
glowMap.colorSpace=T.SRGBColorSpace;
const workHaloMaterial=new T.SpriteMaterial({map:glowMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
const roundedLimb=new T.CapsuleGeometry(1,1,4,8);
const workBeaconGeometry=new T.OctahedronGeometry(.29);
const workBeaconMaterial=new T.MeshBasicMaterial({color:0xffd451,toneMapped:false,transparent:true,depthTest:false,depthWrite:false});
const workRingGeometry=new T.RingGeometry(.74,.83,40);
const workRingMaterial=new T.MeshBasicMaterial({color:0xffce69,transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide,toneMapped:false});
const tags=document.createElement('div');
tags.className='office-tags';
byId('stage').append(tags);
const tagStyles=document.createElement('style');
tagStyles.textContent=`
.office-tags{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:17}
.office-tag{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;line-height:1.25;padding:2px 5px;border-radius:4px;background:#0b1a2bed;color:#edf7ff;font:600 11px/1.25 system-ui,sans-serif;box-shadow:0 1px 3px #0008}
.office-tag.agent{border:1px solid #55768a}
.office-tag.agent[data-active=true]{color:#ffe9a6;border-color:#d8a63e;background:#35290eed}
@media(max-width:550px){.office-tag{font-size:10px}.office-tag.agent{font-size:11px}.ctrl-bar #cam-target-label{display:none}.ctrl-bar .ctrl-btn{font-size:10px;padding-inline:7px}}
`;
document.head.append(tagStyles);
function makeTag(text,className) {
  const tag=document.createElement('span');
  tag.className='office-tag '+className;
  tag.textContent=text;
  tag.hidden=true;
  tags.append(tag);
  return tag;
}
const projectedTag=new T.Vector3();
function positionTag(tag,point,width,height) {
  projectedTag.copy(point).project(camera);
  const x=(projectedTag.x+1)*width/2;
  const y=(1-projectedTag.y)*height/2;
  const visible=projectedTag.z>-1&&projectedTag.z<1&&x>8&&x<width-8&&y>16&&y<height-15;
  tag.hidden=!visible;
  if(visible) {
    const padding=tag.classList.contains('room')?73:96;
    tag.style.left=Math.round(T.MathUtils.clamp(x,padding,width-padding))+'px';
    tag.style.top=Math.round(y)+'px';
  }
}
function updateTags(follow,width,height) {
  for(const person of people) {
    const show=person===follow||person.highlighted||(follow&&person.level===follow.level&&width>=550);
    if(!show) {person.tag.hidden=true; continue;}
    const p=person.figure.position;
    const text=person.agent.name+(person===follow||person.highlighted?' · '+person.poseDetail:'');
    if(person.tag.textContent!==text) person.tag.textContent=text;
    person.tag.dataset.active=String(person.highlighted);
    person.tagPoint.set(p.x,p.y+person.level*story+(person.poseDetail==='Tidur'?1.17:1.86),p.z);
    positionTag(person.tag,person.tagPoint,width,height);
  }
}

function reactionTexture(text,color,emoji=false) {
  const surface=document.createElement('canvas');
  surface.width=192;
  surface.height=96;
  const ink=surface.getContext('2d');
  ink.textAlign='center';
  ink.textBaseline='middle';
  ink.font=emoji?'64px "Segoe UI Emoji",sans-serif':'800 60px system-ui,sans-serif';
  ink.fillStyle=color;
  ink.shadowColor='#111d30';
  ink.shadowBlur=8;
  ink.fillText(text,96,48);
  const map=new T.CanvasTexture(surface);
  map.colorSpace=T.SRGBColorSpace;
  return map;
}
const sleepReaction=reactionTexture('Zzz','#bbdfff');
const gameReactions=[
  {name:'Senang',map:reactionTexture('😄','#ffd478',true)},
  {name:'Kecewa',map:reactionTexture('😞','#ffd478',true)},
  {name:'Kesal',map:reactionTexture('😠','#ffd478',true)},
];
const list = byId('alist');
const people = roster.map((agent, index) => {
  const key = agent.id || agent.name;
  const level = floors.findIndex(([, , keys]) => keys.includes(key));
  if (level < 0) throw new Error('Lantai belum ditetapkan: '+key);
  const slot = floors[level][2].indexOf(key);
  const figure = new T.Group();
  figure.scale.setScalar(avatarScale);
  const body = new T.Group();
  figure.add(body);
  levels[level].add(figure);
  mesh(sphere, agent.skin, [.21,.25,.2], [0,1.62,0], body);
  mesh(sphere, agent.hair, [.215,.12,.204], [0,1.77,-.025], body);
  mesh(roundedLimb,agent.col,[.24,.22,.15],[0,1.15,0],body);
  mesh(sphere,agent.skin,[.085,.09,.08],[0,1.405,0],body);
  for (const side of [-1,1]) {
    mesh(sphere,0x273344,[.024,.027,.012],[side*.072,1.658,.183],body);
    mesh(sphere,agent.skin,[.043,.069,.038],[side*.201,1.617,0],body);
  }
  const legs=[], arms=[];
  for (const side of [-1,1]) {
    const leg=new T.Group(), arm=new T.Group();
    leg.position.set(side*.12,.86,0);
    arm.position.set(side*.3,1.35,0);
    body.add(leg,arm);
    mesh(roundedLimb,0x283747,[.088,.22,.093],[0,-.34,0],leg);
    mesh(sphere,0x182331,[.098,.07,.15],[0,-.72,.05],leg);
    mesh(roundedLimb,agent.col,[.075,.127,.081],[0,-.16,0],arm);
    mesh(roundedLimb,agent.skin,[.062,.074,.066],[0,-.415,0],arm);
    legs.push(leg); arms.push(arm);
  }
  const deskLocation=seatPosition(level,slot);
  const workSeat=new T.Vector3(deskLocation.x,.07,deskLocation.z);
  const facing=deskLocation.angle+Math.PI;
  const leisure=leisureSpots(level,slot,workSeat);
  const mode=leisureModes[index%leisureModes.length];
  const home=leisure[mode].point.clone();
  figure.position.copy(home);
  const tag=makeTag(agent.name,'agent');
  const tagPoint=new T.Vector3();
  const bubble=badge('Sedang bekerja',2.4,'#245461');
  bubble.position.y=1.72;
  bubble.visible=false;
  figure.add(bubble);
  const workHalo=new T.Sprite(workHaloMaterial);
  workHalo.position.y=1.62;
  workHalo.scale.set(3.8,3.05,1);
  const workRing=new T.Mesh(workRingGeometry,workRingMaterial);
  workRing.rotation.x=-Math.PI/2;
  workRing.position.y=.052;
  workHalo.visible=workRing.visible=false;
  const workBeacon=new T.Mesh(workBeaconGeometry,workBeaconMaterial);
  workBeacon.position.y=2.2;
  workBeacon.visible=false;
  workBeacon.renderOrder=30;
  const reaction=new T.Sprite(new T.SpriteMaterial({map:sleepReaction,transparent:true,depthWrite:false,toneMapped:false}));
  reaction.visible=false;
  figure.add(workHalo,workRing,workBeacon,reaction);
  const row = document.createElement('button');
  row.type='button';
  row.style.cssText='display:block;width:100%;text-align:left;padding:6px 8px;color:inherit;background:transparent;border:0;border-left:3px solid '+agent.col+';cursor:pointer';
  row.textContent = String(level+1).padStart(2,'0')+' · '+agent.name;
  row.title=agent.role+' · '+floors[level][0];
  row.setAttribute('aria-pressed','false');
  row.addEventListener('click',()=>selectAgent(lookupAgent(key)));
  list.append(row);
  return {key, agent, level, slot, figure, body, mode, leisure, index, tag, tagPoint, legs, arms, bubble, row, home, workSeat, facing, workHalo, workRing, workBeacon, reaction, highlighted:false, poseDetail:leisureNames[mode], destination:home.clone(), active:false};
});
const lookup = new Map(people.flatMap(person => [person.key,person.agent.name].map(key=>[key.toLowerCase(),person])));
const lookupAgent = value => typeof value==='string' ? lookup.get(value.trim().toLowerCase()) : undefined;
byId('cnt').textContent = roster.length+' Agen';
const signal = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3()]),new T.LineDashedMaterial({color:0xf6bf67,dashSize:.31,gapSize:.22}));
signal.frustumCulled=false;
signal.visible=false;
scene.add(signal);
const lift = new T.Group();
scene.add(lift);
lift.position.set(0,0,5.9);
box(0x5d7d8d,[2.7,.17,2.12],[0,.04,0],lift);
box(0xa3d9e4,[2.7,.12,2.12],[0,2.46,0],lift);
for (const x of [-1.31,1.31]) {
  pane([.05,2.3,2.04],[x,1.25,0],lift);
  for (const z of [-1,1]) box(0x6390a5,[.1,2.4,.1],[x,1.25,z],lift);
}
const doors = [-1,1].map(side=>{
  const door = new T.Group();
  lift.add(door);
  pane([1.23,2.24,.055],[0,1.24,-.98],door);
  door.position.x=side*.64;
  return door;
});
let transferKey='';
let flight=null;
const rideQueue=[];
let focusPerson=null;
let conversation=null;
const cabin=new T.Vector3(0,.15,5.9);
const travelPoint=new T.Vector3();
const routeGoal=new T.Vector3();
const routeGeometry=new T.BufferGeometry();
routeGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(6),3));
routeGeometry.setAttribute('lineDistance',new T.BufferAttribute(new Float32Array(2),1));
const route=new T.Line(routeGeometry,new T.LineDashedMaterial({color:0xffd475,dashSize:.28,gapSize:.16,transparent:true,opacity:.88,depthWrite:false}));
route.frustumCulled=false;
route.visible=false;
scene.add(route);
const travelStep=new T.Vector3();
const meetingPoint=new T.Vector3();
function beginTransfer(from,to,key) {
  if(key===transferKey) return;
  transferKey=key;
  if(!from||!to||from===to) return;
  const next={from,to,clock:0,variant:workDialogIndex};
  workDialogIndex=(workDialogIndex+1)%workDialog.length;
  if(flight) { rideQueue.push(next); return; }
  flight=next;
}
function updateLift(dt) {
  conversation=null;
  const ride=flight;
  if(!ride) return null;
  const {from,to}=ride;
  const bottom=from.level*story, top=to.level*story;
  const cross=bottom!==top;
  const liftTime=cross?Math.max(1.45,Math.abs(top-bottom)*.17):0;
  const start=ride.start??=from.figure.position.clone();
  const origin=ride.origin??=new T.Vector3(Math.sign(start.x)*1.55,.07,start.z);
  const hall=ride.hall??=new T.Vector3(0,.07,4.35);
  const approach=ride.approach??=new T.Vector3(Math.sign(to.workSeat.x)*1.55,.07,to.workSeat.z+.73);
  const visit=ride.visit??=new T.Vector3(to.workSeat.x-Math.sign(to.workSeat.x)*1.13,.07,to.workSeat.z+.73);
  const t=ride.clock+=dt;
  const outbound=cross?5.2+liftTime:1.65;
  const talkStart=outbound+2.7;
  const talkEnd=talkStart+8.4;
  const back=talkEnd+2.7;
  const end=back+(cross?4.6+liftTime:1.65);
  routeGoal.set(0,.15,5.9);
  let routeLevel=null;
  const move=(a,b,at,duration)=>{
    routeGoal.copy(b);
    travelPoint.lerpVectors(a,b,T.MathUtils.clamp((t-at)/duration,0,1));
  };
  let floorY=bottom, open=0;
  if(t<1.65) {
    move(start,origin,0,1.65);
    if(cross) lift.position.y=T.MathUtils.lerp(ride.liftStart??=lift.position.y,bottom,T.MathUtils.smoothstep(t,0,1.65));
  } else if(cross&&t<outbound) {
    if(t<2.9) move(origin,hall,1.65,1.25);
    else if(t<3.7) {open=1;move(hall,cabin,2.9,.8);}
    else if(t<3.7+liftTime) {travelPoint.copy(cabin);routeLevel=top;floorY=T.MathUtils.lerp(bottom,top,T.MathUtils.smoothstep(t,3.7,3.7+liftTime));}
    else {open=1;floorY=top;move(cabin,hall,3.7+liftTime,1.5);}
    lift.position.y=floorY;
  } else if(t<talkStart) {
    floorY=top;
    if(t<outbound+.9) move(cross?hall:origin,approach,outbound,.9);
    else move(approach,visit,outbound+.9,1.8);
  } else if(t<talkEnd) {
    floorY=top;
    travelPoint.copy(visit);
    conversation={from,to,speaker:t<talkStart+4.2?from:to,variant:ride.variant};
  } else if(t<back) {
    floorY=top;
    if(t<talkEnd+1.8) move(visit,approach,talkEnd,1.8);
    else move(approach,cross?hall:origin,talkEnd+1.8,.9);
  } else if(cross&&t<end-1.65) {
    if(t<back+.85) {open=1;floorY=top;move(hall,cabin,back,.85);}
    else if(t<back+.85+liftTime) {travelPoint.copy(cabin);routeLevel=bottom;floorY=T.MathUtils.lerp(top,bottom,T.MathUtils.smoothstep(t,back+.85,back+.85+liftTime));}
    else if(t<back+1.65+liftTime) {open=1;move(cabin,hall,back+.85+liftTime,.8);}
    else move(hall,origin,back+1.65+liftTime,1.3);
    lift.position.y=floorY;
  } else if(t<end) {
    move(origin,from.destination,end-1.65,1.65);
  } else {
    from.figure.position.copy(from.destination);
    flight=rideQueue.shift()||null;
    return null;
  }
  doors.forEach((door,i)=>{door.position.x=(i===0?-1:1)*(.64+open*.58);});
  travelStep.set(travelPoint.x-from.figure.position.x,0,travelPoint.z-from.figure.position.z);
  from.figure.position.copy(travelPoint);
  from.figure.position.y+=floorY-bottom;
  ride.routeLevel=routeLevel;
  return from;
}
let handoff;
const workingSigns={
  work:labelTexture('Sedang bekerja','#245461'),
  send:labelTexture('Menyerahkan tugas','#245461'),
  receive:labelTexture('Menerima tugas','#245461'),
};
function applyState(state) {
  const active = new Set();
  const teamRunning=!state.runtime && state.team?.phase==='running';
  const workers=teamRunning&&Array.isArray(state.team.workers)?state.team.workers:[];
  const dispatch=!state.runtime && state.dispatch?.phase==='running'?state.dispatch:null;
  const pipeline=state.runtime?null:state.pipeline_worker;
  const runtime=state.runtime;
  if(runtime?.connected) {
    for(const record of runtime.workers||[]) {
      const person=lookupAgent(record.to);
      if(person && (!record.phase || ['running','processing'].includes(record.phase))) active.add(person);
    }
  } else if(!runtime && ['active','meeting'].includes(state.mode)) {
    const person=lookupAgent(state.stage);
    if(person) active.add(person);
  }
  const transfer=(runtime?.connected && runtime.workers?.[0])||workers[0]||dispatch||pipeline;
  for (const record of [dispatch,pipeline]) {
    const worker=lookupAgent(record?.to);
    if(worker) active.add(worker);
  }
  for (const worker of workers) {
    const agent=lookupAgent(worker.to);
    if(agent) active.add(agent);
  }
  const explicitHandoff=runtime?.handoffs?.filter(h=>h.evidence==='explicit_runtime_handoff' && Math.abs(Date.now()/1000-h.at)<15).at(-1);
  const from=lookupAgent(runtime?explicitHandoff?.from_role:transfer?.from);
  const to=lookupAgent(runtime?(explicitHandoff?.to_role||transfer?.to):transfer?.to);
  if(to && !runtime) active.add(to);
  handoff = from && to && from !== to ? [from,to] : undefined;
  focusPerson = to || [...active].find(Boolean) || null;
  beginTransfer(from,to,handoff ? from.key+'>'+to.key+'#'+(explicitHandoff?.event_id||transfer.seq||'') : focusPerson?.key||'');
  byId('cam-target-label').textContent = (selectedAgent||(auto&&focusPerson)) ? '('+(selectedAgent||focusPerson).agent.name+')' : '(Gedung 3D)';
  for (const person of people) {
    person.active = active.has(person);
    person.destination.copy(person.home);
    if (person.active) person.destination.copy(person.workSeat);
    const message=teamRunning?'work':person===from?'send':person===to?'receive':'work';
    person.bubble.material.map=workingSigns[message];
  }
  byId('cnt').textContent=people.filter(person=>person.active).length+' PERAN AKTIF · '+people.length+' PERAN';
}
byId('cam-btn-text').textContent='Auto Fokus: ON';
byId('cam-toggle').setAttribute('aria-pressed','true');
window.toggleCam=()=>{
  auto=!auto;
  selectAgent(null);
  byId('cam-toggle').setAttribute('aria-pressed',String(auto));
  byId('cam-btn-text').textContent='Auto Fokus: '+(auto?'ON':'OFF');
};
window.resetView=()=>{yaw=.31;pitch=.16;zoom=1;selectAgent(null);};
window.zoomIn=()=>{zoom=Math.min(2.5,zoom*1.14);};
window.zoomOut=()=>{zoom=Math.max(.55,zoom/1.14);};
let pointer;
canvas.addEventListener('pointerdown',event=>{pointer=[event.clientX,event.clientY];canvas.setPointerCapture(event.pointerId);});
canvas.addEventListener('lostpointercapture',()=>{pointer=undefined;});
canvas.addEventListener('pointermove',event=>{
  if (!pointer) return;
  yaw-=(event.clientX-pointer[0])*.006;
  pitch=T.MathUtils.clamp(pitch+(event.clientY-pointer[1])*.006,-.06,1.42);
  pointer=[event.clientX,event.clientY];
});
canvas.addEventListener('wheel',event=>{
  event.preventDefault();
  (event.deltaY<0?window.zoomIn:window.zoomOut)();
},{passive:false});
canvas.style.touchAction='none';
const viewSize=new T.Vector2();
const step=new T.Vector3();
const desiredTarget=new T.Vector3();
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let previous=0, cameraDistance=74;
target.set(0,16.8,0);
const ray=new T.Raycaster();
const cameraRay=new T.Vector3();
const focusProbe=new T.Vector3();
const ghosts=new Map();
let lastFade=0;
function revealAgent(person,ms) {
  if(person&&ms-lastFade<140) return;
  lastFade=ms;
  const hit=new Set();
  if(person) {
    scene.updateMatrixWorld(true);
    for(const [x,y] of [[0,0],[0,.36],[0,-.36],[-.31,.15],[.31,.15]]) {
      focusProbe.copy(desiredTarget);
      focusProbe.x+=x;
      focusProbe.y+=y;
      cameraRay.subVectors(focusProbe,camera.position);
      ray.far=Math.max(0,cameraRay.length()-.16);
      ray.set(camera.position,cameraRay.normalize());
      for(const item of ray.intersectObjects(scenery,false)) hit.add(item.object);
    }
  }
  for(const [object,original] of ghosts) {
    if(hit.has(object)) continue;
    object.material.dispose();
    object.material=original;
    ghosts.delete(object);
  }
  for(const object of hit) {
    if(ghosts.has(object)) continue;
    ghosts.set(object,object.material);
    object.material=object.material.clone();
    object.material.transparent=true;
    object.material.opacity=.16;
    object.material.depthWrite=false;
  }
}

let casualChat=null;
let nextCasualChat=18000;
function updateCasualChat(ms) {
  if(flight||focusPerson) {
    casualChat=null;
    nextCasualChat=Math.max(nextCasualChat,ms+25000);
    return;
  }
  if(casualChat&&(ms-casualChat.started>=8400||casualChat.from.active||casualChat.to.active)) casualChat=null;
  if(!casualChat&&ms>=nextCasualChat) {
    nextCasualChat=ms+85000;
    const candidates=[];
    for(const [index,from] of people.entries()) {
      for(const to of people.slice(index+1)) {
        if(from.level===to.level&&from.mode!=='sleep'&&to.mode!=='sleep'&&from.figure.position.distanceTo(to.figure.position)<9) candidates.push([from,to]);
      }
    }
    if(candidates.length) {
      const [from,to]=candidates[Math.floor(Math.random()*candidates.length)];
      casualChat={from,to,started:ms,casual:true,variant:casualDialogIndex};
      casualDialogIndex=(casualDialogIndex+1)%casualDialog.length;
    }
  }
  if(casualChat) {
    casualChat.speaker=ms-casualChat.started<4200?casualChat.from:casualChat.to;
    conversation=casualChat;
  }
}

function frame(ms) {
  requestAnimationFrame(frame);
  const dt=Math.min(.065,(ms-previous)/1000);
  previous=ms;
  updateRoofBeacon(ms);
  const traveler=updateLift(dt);
  updateCasualChat(ms);
  route.visible=Boolean(traveler&&!conversation);
  if(route.visible){
    const position=traveler.figure.position;
    const levelY=traveler.level*story+position.y+.085;
    const points=routeGeometry.attributes.position;
    points.setXYZ(0,position.x,levelY,position.z);
    const goalY=flight.routeLevel===null?levelY:flight.routeLevel+.235;
    points.setXYZ(1,routeGoal.x,goalY,routeGoal.z);
    points.needsUpdate=true;
    const distances=routeGeometry.attributes.lineDistance;
    distances.setX(1,Math.hypot(routeGoal.x-position.x,goalY-levelY,routeGoal.z-position.z));
    distances.needsUpdate=true;
  }
  for (const person of people) {
    const {figure}=person;
    const talking=Boolean(conversation&&(person===conversation.from||person===conversation.to));
    if(!person.active&&!talking&&person!==traveler) {
      const interval=52000+person.index%4*7500;
      const offset=(person.index*2939)%interval;
      const phase=Math.floor((ms+offset)/interval);
      person.mode=leisureModes[(person.index+phase)%leisureModes.length];
      person.home.copy(person.leisure[person.mode].point);
    }
    person.destination.copy(person.active?person.workSeat:person.home);
    const meetingGuest=person===flight?.to;
    step.subVectors(meetingGuest?person.workSeat:person.destination,figure.position);
    const inTransit=person===traveler;
    const walking=!inTransit && step.lengthSq()>.0025;
    if (walking) {
      figure.position.addScaledVector(step,Math.min(1,dt*3.4/step.length()));
      figure.rotation.y=Math.atan2(step.x,step.z);
    }
    const resting=!inTransit&&!walking&&!person.active&&!meetingGuest;
    const bed=person.leisure.sleep;
    const lying=resting&&person.mode==='sleep'&&!talking&&figure.position.distanceToSquared(bed.point)<.0025;
    if(lying) figure.position.copy(bed.point);
    const typing=person.active&&!talking&&!inTransit&&!walking;
    const gaming=resting&&person.mode==='game'&&!talking;
    const seated=typing||(resting&&person.mode!=='sleep'&&(!talking||conversation.casual));
    if(typing) figure.rotation.y=person.facing;
    else if(resting) figure.rotation.y=person.leisure[person.mode].facing;
    const walkingInLift=inTransit&&travelStep.lengthSq()>.000005;
    if (walkingInLift) figure.rotation.y=Math.atan2(travelStep.x,travelStep.z);
    if(talking&&!walking) {
      const other=person===conversation.from?conversation.to:conversation.from;
      figure.rotation.y=Math.atan2(other.figure.position.x-figure.position.x,other.figure.position.z-figure.position.z);
    }
    const stride=(walking||walkingInLift)&&!reducedMotion?Math.sin(ms*.012+person.slot*.5)*.42:0;
    person.body.rotation.x=lying?-Math.PI/2:0;
    person.body.position.y=lying?bed.bodyY+(!reducedMotion?Math.sin(ms*.003)*.013:0):seated?-.24:0;
    person.body.position.z=lying?bed.bodyZ:0;
    person.legs[0].rotation.x=seated?-1.24:stride;
    person.legs[1].rotation.x=seated?-1.24:-stride;
    const tap=(typing||gaming)&&!reducedMotion?Math.sin(ms*(typing?.028:.012)+person.index)*.13:0;
    person.arms[0].rotation.x=(typing||gaming)?-1.28+tap:seated?-.52:-stride;
    person.arms[1].rotation.x=(typing||gaming)?-1.23-tap:seated?-.52:stride;
    if(talking&&!reducedMotion&&person===conversation.speaker) person.arms[1].rotation.x=-.62+Math.sin(ms*.013)*.27;
    const speaking=talking&&person===conversation.speaker;
    const taskSpeaker=speaking&&!conversation.casual;
    person.highlighted=person.active||taskSpeaker;
    const highlight=person.highlighted?'#47391c':'transparent';
    if(person.highlightColor!==highlight) {
      person.highlightColor=highlight;
      person.row.style.background=highlight;
    }
    const gameTime=(ms+person.index*1739)/7400;
    const mood=gaming?gameReactions[Math.floor(gameTime)%gameReactions.length]:null;
    const reactionPhase=reducedMotion?.35:lying?((ms+person.index*270)%2700)/2700:gameTime%1;
    person.reaction.visible=lying||Boolean(mood&&(reducedMotion||reactionPhase<.46));
    if(person.reaction.visible) {
      person.reaction.material.map=lying?sleepReaction:mood.map;
      person.reaction.material.opacity=lying?.42+.58*Math.sin(Math.PI*reactionPhase):1;
      person.reaction.position.set(lying?-.32:.60,lying?1.82+reactionPhase*.38:2.24+Math.sin(reactionPhase*Math.PI)*.18,lying?bed.pillowZ:0);
      person.reaction.scale.set(lying?1.34:1.02,lying?.67:.51,1);
    }
    if(mood&&!reducedMotion&&reactionPhase<.26) {
      person.arms[0].rotation.x=-1.28-Math.sin(reactionPhase/.26*Math.PI)*.84;
    }
    person.poseDetail=taskSpeaker?'Serah terima tugas':person.active?'Bekerja':talking?'Mengobrol':
      lying?'Tidur':mood?'Main game · '+mood.name:person.mode==='sleep'?(meetingGuest?'Menunggu rekan':'Menuju kasur'):leisureNames[person.mode];
    person.bubble.visible=typing;
    person.workHalo.visible=person.highlighted;
    person.workRing.visible=person.highlighted;
    person.workBeacon.visible=person.highlighted;
    person.workBeacon.position.y=typing?1.86:2.12;
  }
  const follow=selectedAgent||(auto?(traveler||focusPerson):null);
  const movingBetween=follow&&follow===traveler;
  showActivity(traveler,focusPerson);
  signal.visible=Boolean(handoff&&!traveler);
  if (signal.visible) {
    const [from,to]=handoff;
    const a=from.figure.position,b=to.figure.position;
    const ya=from.level*story+1.1,yb=to.level*story+1.1;
    const position=signal.geometry.attributes.position;
    position.setXYZ(0,a.x,ya,a.z);
    position.setXYZ(1,0,ya,5.65);
    position.setXYZ(2,0,yb,5.65);
    position.setXYZ(3,b.x,yb,b.z);
    position.needsUpdate=true;
    signal.computeLineDistances();
  }
  const width=Math.max(1,canvas.clientWidth),height=Math.max(1,canvas.clientHeight);
  const aspect=width/height;
  renderer.getSize(viewSize);
  if (viewSize.x!==width||viewSize.y!==height||camera.aspect!==aspect) {
    camera.aspect=aspect;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height,false);
  }
  const base=follow?(movingBetween?20:17.8):72;
  if (follow) {
    const p=follow.figure.position;
    desiredTarget.set(p.x,p.y+follow.level*story+1.04,p.z);
  } else desiredTarget.set(0,16.9,0);
  const ease=reducedMotion?1:1-Math.exp(-dt*4.2);
  target.lerp(desiredTarget,ease);
  cameraDistance=T.MathUtils.lerp(cameraDistance,base*Math.max(1,(follow?1.03:.87)/aspect)/zoom,ease);
  const tilt=follow?pitch-.065:pitch;
  camera.position.set(target.x+cameraDistance*Math.cos(tilt)*Math.sin(yaw),target.y+cameraDistance*Math.sin(tilt),target.z+cameraDistance*Math.cos(tilt)*Math.cos(yaw));
  camera.lookAt(target);
  revealAgent(follow,ms);
  renderer.render(scene,camera);
  updateTags(follow,width,height);
}
requestAnimationFrame(frame);
function renderRuntimeDetails(rt) {
  const panel=byId('runtime-detail');
  if(!panel)return;
  const rows=[];
  const row=label=>{const el=document.createElement('div');el.textContent=label;el.style.padding='4px 10px';rows.push(el);};
  row((rt?.active_turns??rt?.active_tasks??0)+' tugas nyata · '+(rt?.workers?.filter(w=>!w.phase||['running','processing'].includes(w.phase)).length||0)+' eksekusi/peran tercatat');
  row(rt?.explicit_events_connected?'Event pekerja/progres: tersambung':rt?.worker_adapter_installed?'Pencatat pekerja bidang dan subagen siap; belum ada event terbaru.':'Pencatat pekerja belum tersambung.');
  if(rt?.live_subagents!=null)row(rt.live_subagents+' subagen aktif terverifikasi'+(rt.native_unknown?' · '+rt.native_unknown+' status belum terverifikasi':''));
  for(const task of (rt?.tasks||[]).slice(-16)) {
    const role=lookupAgent(task.role)?.agent.name||'Hermes umum';
    const phase={running:'Aktif',processing:'Memproses',queued:'Dijadwalkan',waiting:'Menunggu',done:'Selesai',failed:'Gagal',cancelled:'Dibatalkan',unknown:'Belum terverifikasi'}[task.phase]||'Belum terverifikasi';
    row(role+' · '+phase+(task.role_basis==='last_confirmed_tool'?' · pemetaan dari aktivitas terakhir':'')+(task.agent_kind==='subagent'?' · subagen native':task.agent_kind==='agency_worker'?' · pekerja bidang':task.agent_kind==='router_io'?' · I/O routing':' · turn Hermes')+(task.task_id?' #'+task.task_id.slice(-5):''));
  }
  for(const h of (rt?.handoffs||[]).slice(-4))if(h.evidence==='explicit_runtime_handoff')row('Oper tugas: '+(lookupAgent(h.from_role)?.agent.name||'Hermes')+' → '+(lookupAgent(h.to_role)?.agent.name||'Hermes'));
  panel.replaceChildren(...rows);
}
let lastSuccessfulSync=0;
async function refresh() {
  try {
    const response=await fetch('/api/state',{signal:AbortSignal.timeout(4500),cache:'no-store'});
    if (!response.ok) throw new Error(String(response.status));
    const state=await response.json();
    const rt=state.runtime;
    const fresh=rt && rt.connected && Number.isFinite(rt.observed_at) && Math.abs(Date.now()/1000-rt.observed_at)<15;
    if(!fresh) throw new Error('Runtime metadata is stale or unavailable');
    lastSuccessfulSync=Date.now();
    applyState(state);
    byId('clock').textContent=state.server_time || '--:-- WIB';
    byId('learn-count').textContent=state.learning_count ?? '—';
    byId('mode-text').textContent=rt?.label || state.label || 'Status belum tersedia';
    byId('mode-badge').className='badge '+(rt?.active_turns?'live':'standby');
    byId('pdot').style.display=rt?.active_turns?'inline-block':'none';
    const working=people.filter(person=>person.active);
    const completed=state.dispatch && lookupAgent(state.dispatch.to);
    sync.textContent=working.length ? working.map(person=>person.agent.name).join(' · ')
      : state.team?.phase==='running' ? 'Menyiapkan tahap berikutnya'
      : state.team?.phase==='failed' ? 'Tugas tim gagal'
      : state.team?.phase==='done' ? 'Tugas tim selesai'
      : completed && state.dispatch.phase !== 'running' ? completed.agent.name + (state.dispatch.phase === 'done' ? ' · Selesai' : ' · Gagal')
      : 'Mode siaga';
    if(rt) sync.textContent='Terhubung · '+rt.active_turns+' tugas Hermes · diperbarui '+new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Jakarta'}).format(new Date(rt.observed_at*1000));
    renderRuntimeDetails(rt);
    const entries=(state.events||[]).slice(-12).reverse().map(event=>{
      const row=document.createElement('div');
      row.style.padding='5px 10px';
      row.textContent=(typeof event.ts==='number'?new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Jakarta'}).format(new Date(event.ts*1000))+' · ':'')+event.actor+' · '+event.msg;
      return row;
    });
    byId('activity-log').replaceChildren(...entries);
  } catch {
    applyState({});
    const ago=lastSuccessfulSync?Math.floor((Date.now()-lastSuccessfulSync)/1000):null;
    sync.textContent='Koneksi terputus · status tidak diketahui'+(ago===null?'':' · sinkron terakhir '+ago+' detik lalu');
    byId('mode-text').textContent='Status Hermes belum terverifikasi';
    byId('mode-badge').className='badge standby';
    byId('pdot').style.display='none';
    byId('clock').textContent='--:-- WIB';
    byId('cnt').textContent='STATUS TIDAK DIKETAHUI · '+people.length+' PERAN';
  } finally {
    setTimeout(refresh,2500);
  }
}
refresh();

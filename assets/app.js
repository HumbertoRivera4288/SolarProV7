const byId = id => document.getElementById(id);
const form = byId('sim');
const developmentCredit = document.querySelector('footer .development-credit').outerHTML;
const format = (n, digits = 2) => new Intl.NumberFormat('es-MX', {maximumFractionDigits:digits}).format(n);
const money = n => '$' + format(n) + ' MXN';
const safe = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const product = id => 'https://betaweb.syscom.mx/products/' + id;
const link = (label, url) => url ? '<a href="' + url + '" target="_blank" rel="noopener">' + label + '</a>' : label;
const loads = [
  ['Ultraportátil','',0,8,45,4,100,false,'Laptop aportada por el alumno.','lap1'],
  ['Uso general','',0,14,65,4,100,false,'Laptop aportada por el alumno.','lap2'],
  ['Alto rendimiento','',0,6,90,4,100,false,'Laptop aportada por el alumno.','lap3'],
  ['Gaming o estación móvil','',0,4,150,4,100,false,'Laptop aportada por el alumno.','lap4'],
  ['Pantalla LED 50″','Samsung QB50C',225976,1,110,2,100,false,'Pantalla HDMI. 110 W estimados.'],
  ['PC del profesor','AOC A3AR5',251304,1,110,5,100,true,'110 W estimados para el puesto, incluida la pantalla externa.'],
  ['Aire acondicionado','AUFIT QHI-R32-24K-220',244161,1,2000,5,100,false,'24,000 BTU/h de refrigeración. 2,000 W eléctricos estimados.'],
  ['Proyector láser','Epson BrightLink EB-770Fi','https://files.support.epson.com/docid/cpd6/cpd63110.pdf#page=358',1,277,2,100,false,'Modo normal: 277 W de referencia a 100–120 V; modo extendido o silencioso: 208 W. Proveedor externo.'],
  ['Lámparas LED','JWJ JLPP-40L',228867,6,40,6,100,true,'40 W de ficha por luminaria.']
];
const panels = {
 longi645:{name:'LONGi LR7-72HVH-645M',id:237575,w:645,voc:53.8,vmp:44.46,imp:14.51,isc:15.17,temp:.002,usd:205},
 longi475:{name:'LONGi LR7-54HVBB-475M',id:255802,w:475,voc:40.42,vmp:33.4,imp:14.23,isc:14.88,temp:.002,usd:222.96},
 elite480:{name:'ELITEsolar ETN760TBHGL480W',id:242012,w:480,voc:43.27,vmp:37.13,imp:12.93,isc:13.67,temp:.0028,usd:162.65},
 longi540:{name:'LONGi LR7-60HVHL-540M',id:242558,w:540,voc:44.88,vmp:37.11,imp:14.55,isc:15.25,temp:.002,usd:227.31}
};
const inverters = {
 micro:{name:'Hoymiles HMS20004TA',id:215988,kw:2,usd:395.90,kind:'Microinversor',ports:4,dc:{voc:60,min:16,max:60,start:22,imp:16,isc:20,watts:670}},
 mic:{name:'Growatt MIC3300TLX2',id:225257,kw:3.3,usd:487.15,kind:'Cadena',strings:1,dc:{voc:550,min:80,max:500,start:100,imp:16,isc:16,watts:4900}},
 hybrid:{name:'Hoymiles HYS7.6LVUSG1',id:261922,kw:7.5,usd:3825,kind:'Híbrido',strings:2,storage:['v5','v12','ebox'],backupKw:7.5,dc:{voc:550,min:125,max:500,start:150,imp:16,isc:20,watts:11250}},
 xh:{name:'Growatt MIN5000TLXHUS',id:226280,kw:5,usd:1809,kind:'Híbrido',strings:2,storage:['apx'],backupKw:5,dc:{voc:600,min:200,max:500,start:80,imp:13.5,isc:16.9,watts:10000}}
};
const cells = {
 v5:{name:'Pytes V5BATTERY',id:230485,usd:1684.24,kwh:5.12,usable:4.60,volts:51.2,ah:100,dcKw:2.24,max:3},
 v12:{name:'Pytes V12',id:242809,usd:3828,kwh:11.776,usable:10.24,volts:51.2,ah:230,dcKw:5.7,max:3,condition:'Confirma con el proveedor el firmware y la comunicación CAN de esta combinación antes de comprar.'},
 ebox:{name:'Pytes EBOX48100R',id:230476,usd:1736.64,kwh:5.12,usable:4.60,volts:51.2,ah:100,dcKw:2.375,max:3,condition:'Modelo descontinuado en Syscom. Aplicable a equipos existentes.'},
 apx:{name:'Growatt APX5.0PB1US',id:223346,usd:1862.98,kwh:5,usable:4.5,volts:400,dcKw:2.5,max:6,condition:'Confirma con Syscom la revisión del inversor, del equipo de transferencia y la tensión real del servicio.',accessories:[
   {name:'Growatt APX55042P0US · Módulo de potencia',id:230894,usd:1166.55},
   {name:'Growatt SYN200XHUS1 · Transferencia',id:232558,usd:2165.08}
 ]}
};
const taxFactor = 1.16;
const sourceDate = '4 de diciembre de 2026';
const climateNote = 'Las horas solares pico, el rendimiento, la tarifa de ejemplo y el periodo de uso son supuestos editables. El ahorro usa un balance anual acotado y un porcentaje de aprovechamiento para representar variaciones de horario, clima y estacionalidad. Para validar en sitio se requieren mediciones, perfil horario, sombreado y revisión del servicio eléctrico, tensiones de respaldo y reparto de cargas por línea.';
const references = [
  ['CFE · modalidades de contratación fotovoltaica','https://app.cfe.mx/Libros/LIBRO_Somos_mas_que_ahorro.pdf#page=101'],
  ['Epson BrightLink EB-770Fi · especificaciones eléctricas','https://files.support.epson.com/docid/cpd6/cpd63110.pdf#page=358'],
  ['Ficha del inversor híbrido Hoymiles','https://www.hoymiles.com/uploadfile/1/202506/44a6268817.pdf'],
  ['Manual Hoymiles, serie HYS-LV','https://www.solar-electric.com/lib/wind-sun/HYS_HAS-3.8-11.5-LV-USG1-Series_User-Manual.pdf'],
  ['Manuales de Growatt: MIN-XH-US','https://us.growatt.com/upload/file/MIN_3000-7600TL-XH-US_Datasheet_EN_202401.pdf'],
  ['Growatt APX: características del sistema','https://us.growatt.com/upload/file/APX_HV_Battery_System_US_User_Manual_EN_202411.pdf'],
  ['Pytes V12: protocolos de comunicación','https://www.pytesusa.com/public/upload/20250922/3b275510ce02ffec172e709ae9c6398e.pdf#page=20'],
  ['Compatibilidad de inversores, baterías y accesorios','https://betaweb.syscom.mx/blog/guia-de-compatibilidad-de-componentes-para-sistemas-solares-hibridos-huawei-growatt-hoymiles-y-sol-ark']
];
const number = (id,label,value,min=0,max=10000000,step='any',required=true) =>
  '<input id="' + id + '" aria-label="' + label + '" type="number" value="' + value + '" min="' + min + '" max="' + max + '" step="' + step + '"' + (required?' required':'') + '>';
const fields = configs => configs.map(([id,label,...settings]) => '<label>' + label + number(id,label,...settings) + '</label>').join('');
const model = (name,id) => id ? link(name, typeof id === 'string' ? id : product(id)) : name;
byId('loads').innerHTML = loads.map(([name,sku,id,qty,w,h,sim,backup,note,profile],i) => {
  const key = profile || i-3;
  const heading = profile
    ? '<input id="name'+key+'" aria-label="Modelo o perfil de laptop, grupo '+(i+1)+'" value="'+safe(name)+'" maxlength="80">'
    : name + '<small>' + model(sku,id) + '</small>';
  return '<tr><th scope="row">' + heading + '<small>' + note + '</small></th>' +
  [[qty,'Cantidad',0,10000,1],[w,'Potencia',0,100000],[h,'Horas',0,24],[sim,'Simultaneidad',0,100]].map(([value,label,...limits],j) =>
    '<td'+(j===3?' class="advanced-col"':'')+'>' + number('l'+key+'_'+j,label+' · '+name,value,...limits)+'</td>').join('')+
  '<td class="advanced-col"><input aria-label="Incluir en respaldo · '+name+'" id="b'+key+'" type="checkbox" '+(backup?'checked':'')+'></td><td id="energy'+key+'"></td></tr>';
}).join('');
byId('calendar').innerHTML = fields([['days','Días de clase/año',200,1,365,1]]);
const selectField=(id,label,items)=>'<label>'+label+'<select id="'+id+'">'+items.map(([value,title])=>'<option value="'+value+'">'+title+'</option>').join('')+'</select></label>';
byId('choices').innerHTML=selectField('storageMode','Uso de baterías',[['off','Sin batería'],['on','Con batería']])+
 selectField('panel','Panel solar',Object.entries(panels).map(([key,panel])=>[key,panel.name+' · '+panel.w+' W']))+
 selectField('inv','Inversor',Object.entries(inverters).map(([key,inverter])=>[key,inverter.name+' · '+inverter.kw+' kW · '+inverter.kind]))+
 selectField('cell','Modelo de batería',Object.entries(cells).map(([key,battery])=>[key,battery.name+' · '+format(battery.kwh)+' kWh']));
byId('pv').innerHTML=fields([['hsp','Horas solares pico',5.5,.1,12],['pr','Rendimiento global (%)',78,1,100],['goal','Meta de cobertura diaria (%)',100,1,100],['cold','Temperatura mínima de célula (°C)',5,-40,25],['hot','Temperatura máxima de célula (°C)',70,25,85]]);
byId('battery').innerHTML=fields([['aut','Autonomía objetivo (h)',3,0,72],['dod','Profundidad de descarga (%)',80,1,90],['eff','Eficiencia batería a CA (%)',92,1,100]]);
const groups=['Laptops','Pantalla LED','PC del profesor','Aire acondicionado','Proyector Epson','Lámparas LED'];
byId('devicePicks').innerHTML=groups.map((name,i)=>'<label><input type="checkbox" id="device'+i+'" checked>'+name+'</label>').join('');
byId('rate').innerHTML = fields([['tariff','Precio de energía (MXN/kWh)',3.2,0,1000]]);
byId('priceInputs').innerHTML = fields([['fx','Tipo de cambio (MXN por USD)',18,1,100],['parts','Materiales (MXN, IVA incluido)',8500,0,10000000],['labor','Instalación (MXN, IVA incluido)',10000,0,10000000]]);
byId('economy').innerHTML = fields([['use','Generación coincidente con el uso del aula (%)',85,0,100],['solarDays','Días de generación/año',365,0,365,1]]);
const categories=['Paneles','Inversores','Baterías','Montaje, protecciones y cableado','Instalación y puesta en marcha'];
byId('catalog').innerHTML=categories.map((name,i)=>'<tr><th>'+name+'<small id="sku'+i+'"></small></th><td class="unitbox">'+number('qty'+i,'Cantidad · '+name,[10,1,1,1,1][i],0,[48,12,6,1,1][i],1)+'</td><td id="price'+i+'"></td><td id="subtotal'+i+'"></td></tr>').join('');
byId('method').innerHTML='<p>Consumo diario = cantidad × watts × horas / 1,000. La demanda simultánea usa el porcentaje de equipos encendidos al mismo tiempo. Generación diaria estimada = potencia fotovoltaica × horas solares pico × rendimiento, limitada de forma aproximada por la potencia del inversor. El autoconsumo directo considera los días de clase y el aprovechamiento durante ese horario. En medición neta se estima además la generación anual restante que puede aprovecharse o compensarse hasta el consumo pendiente del mismo medidor, a tarifa media y sin duplicar el autoconsumo. Recuperación simple = inversión / ahorro anual. Se excluyen excedentes vendidos, cargos fijos, financiamiento, degradación, mantenimiento y reemplazos.</p><p>'+climateNote+'</p>';
const val = id => byId(id).valueAsNumber;
const set = (id,html) => byId(id).innerHTML = html;
const sum = values => values.reduce((total,n)=>total+n,0);
const table = (headers, rows) => '<table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
function electrical(length, p) {
 const cold = val('cold') - 25;
 const hot = val('hot') - 25;
 return {
   vocCold: length*p.voc*(1-p.temp*cold)*1.03,
   vocHot: length*p.voc*(1-p.temp*hot),
   vmpHot: length*p.vmp*(1-.0034*hot),
   vmpCold: length*p.vmp*(1-.0034*cold),
   isc: p.isc*1.03
 };
}
function grouping(n, units, inverter, panel) {
 if (!n || !units) return null;
 const {dc, ports, strings} = inverter;
 const valid = length => {
   const {vocCold,vocHot,vmpHot,vmpCold,isc} = electrical(length,panel);
   return length*panel.w <= dc.watts && vocCold < dc.voc && vocHot >= dc.start &&
     vmpHot >= dc.min && vmpCold <= dc.max && panel.imp <= dc.imp && isc <= dc.isc;
 };
 if (ports) {
   if (n < units || n > units*ports || !valid(1)) return null;
   return Array.from({length:units},(_,i)=>Math.floor(n/units)+(i<n%units?1:0));
 }
 if (units !== 1 || n*panel.w > dc.watts) return null;
 if (valid(n)) return [n];
 const left = Math.floor(n/2);
 const right = n-left;
 return strings===2 && valid(left) && valid(right) ? [left,right] : null;
}
function unitsFor(n, inverter) {
 return inverter.ports ? Math.ceil(n/inverter.ports) : Number(n>0);
}
function allocateOutlets(requested, outletLimit) {
 const total = sum(requested);
 if (total <= outletLimit) return requested;
 const shares = requested.map((quantity,index)=>{
   const exact = quantity*outletLimit/total;
   return {index, whole:Math.floor(exact), fraction:exact%1};
 });
 const result = shares.map(share=>share.whole);
 const remaining = outletLimit-sum(result);
 shares.sort((a,b)=>b.fraction-a.fraction || a.index-b.index);
 shares.slice(0,remaining).forEach(({index})=>result[index]++);
 return result;
}
function metrics(items) {
 return items.map(([label,value])=>'<div><strong>'+value+'</strong>'+label+'</div>').join('');
}
byId('loadOptions').addEventListener('click',()=>{
  const expanded = byId('loadTable').classList.toggle('show-advanced');
  byId('loadOptions').setAttribute('aria-expanded',String(expanded));
  byId('loadOptions').textContent = expanded ? 'Ocultar ajustes avanzados' : 'Mostrar ajustes avanzados';
});

function returnBars(result) {
  const years = [0, 2, 4, 6, 10];
  const balances = years.map(year => result.savings*year-result.investment);
  const max = Math.max(1,...balances.map(Math.abs));
  return '<section class="cash-chart"><h3>Saldo acumulado de la inversión</h3>'+
    years.map((year,i)=>{
      const balance = balances[i];
      return '<div class="balance-row"><span>Año '+year+'</span><span class="balance-track"><i class="'+
        (balance<0?'negative':'positive')+'" style="width:'+Math.abs(balance)/max*50+'%"></i></span><strong>'+
        (balance<0?'−':'')+money(Math.abs(balance))+'</strong></div>';
    }).join('')+'</section>';
}
function updateFlow({consumers,generation,batteryLimit,autonomy,inverterAc}) {
  const hour = val('hour');
  const disconnected = byId('outage').checked;
  const sunHours = Array.from({length:24},(_,h)=>h>=6&&h<18?Math.sin(Math.PI*(h+.5-6)/12):0);
  const sunTotal = sum(sunHours);
  const solar = sunHours.map(weight=>Math.min(inverterAc,generation*weight/sunTotal));
  const load = sunHours.map((_,h)=>sum(consumers.map(c=>c.qty*c.w/1000*Math.min(1,Math.max(0,c.h-((h+16)%24))))));
  const essential = sum(consumers.filter(c=>c.backup).map(c=>c.peak));
  const demand = disconnected?essential:load[hour];
  const backupAvailable = disconnected&&autonomy>0;
  const pv = disconnected&&!backupAvailable?0:solar[hour];
  const direct = Math.min(demand,pv);
  const battery = backupAvailable?Math.min(batteryLimit,Math.max(0,demand-direct)):0;
  const grid = disconnected?0:demand-direct;
  const excess = disconnected?0:pv-direct;
  const unmet = Math.max(0,demand-direct-battery-grid);
  const delivered = direct+battery+grid;
  byId('clock').value=String(hour).padStart(2,'0')+':00';
  const state = [
    ['Paneles',pv,pv>0?'Generación fotovoltaica':'Salida solar en CA'],
    ['Inversor',pv,pv>0?'Convierte de CD a CA':'Sin conversión solar'],
    ['Aula',delivered,disconnected?'Circuitos esenciales':'Demanda: '+format(demand)+' kW'],
    ['Red CFE',grid||excess,disconnected?'Interrumpida':grid>0?'Importación de red':excess>0?'Excedente potencial':'Sin intercambio'],
    ['Batería',battery,backupAvailable?'Respaldo disponible':batteryLimit?'En reserva':'Sin almacenamiento']
  ];
  set('liveFlow',state.map(([label,power,description])=>'<div class="flow-unit'+(power>0?' energized':'')+'"><span>'+label+
    '</span><strong>'+format(power)+' <small>kW</small></strong><small>'+description+'</small></div>').join(''));
  const peak = Math.max(.1,...solar,...load);
  set('hourChart',solar.map((kw,h)=>'<button type="button" data-hour="'+h+'" aria-pressed="'+(h===hour)+'" aria-label="'+
    String(h).padStart(2,'0')+':00, sol '+format(kw)+' kW, aula '+format(load[h])+' kW" title="'+
    String(h).padStart(2,'0')+':00 · '+format(kw)+' kW solares · '+format(load[h])+' kW de demanda"><i style="height:'+
    100*kw/peak+'%"></i><i style="height:'+100*load[h]/peak+'%"></i></button>').join(''));
  byId('flowNote').textContent = disconnected
    ? 'Solo se consideran los circuitos de respaldo. '+(backupAvailable?'Autonomía estimada sin sol: '+format(autonomy)+' h. ':'Sin respaldo calculado. ')+(unmet>0?'Demanda esencial sin atender: '+format(unmet)+' kW.':'')
    : 'El aula usa '+format(direct)+' kW del sol y '+format(grid)+' kW de CFE. '+(excess>0?'Hay '+format(excess)+' kW de excedente potencial.':'');
}


function render() {
  const p = panels[byId('panel').value];
  const inv = inverters[byId('inv').value];
  const micro = Boolean(inv.ports);
  const storageEnabled = byId('storageMode').value==='on' && Boolean(inv.storage);
  const cellSelect = byId('cell');
  for (const option of cellSelect.options) {
    option.hidden = option.disabled = storageEnabled && !inv.storage.includes(option.value);
  }
  if (storageEnabled && !inv.storage.includes(cellSelect.value)) cellSelect.value=inv.storage[0];
  cellSelect.disabled = cellSelect.parentElement.hidden = !storageEnabled;
  byId('batterySettings').hidden = !storageEnabled;
  const cell = storageEnabled ? cells[cellSelect.value] : null;
  const batteryQuantity = byId('qty2');
  const automatic = byId('sizing').value==='auto';
  batteryQuantity.disabled = !cell || automatic;
  batteryQuantity.min = cell && !automatic ? 1 : 0;
  batteryQuantity.max = cell?.max || 0;
  if (!cell) batteryQuantity.value=0;
  byId('storageNote').textContent = !storageEnabled
    ? 'El sistema usa la red de CFE y se apaga cuando falla la red.'
    : inv===inverters.xh
      ? 'El MIN5000TLXHUS requiere paneles de baja corriente. El ELITEsolar de 480 W es compatible en las condiciones de ejemplo.'
      : 'Elige el modelo de batería y marca en Consumo los equipos que quieres respaldar.';
  const laptopEnabled = byId('device0').checked;
  byId('laptopScenario').hidden = byId('doubleOutlets').disabled = !laptopEnabled;
  loads.forEach((item,i)=>{
    const key = item[9] || i-3;
    const enabled = byId('device'+(item[9]?0:i-3)).checked;
    const row = byId('l'+key+'_0').closest('tr');
    row.hidden = !enabled;
    row.querySelectorAll('input').forEach(field=>field.disabled=!enabled);
  });
  byId('otherKwh').disabled=byId('settlement').value==='direct';
  const invalid = form.querySelector('input:invalid:not(:disabled)');
  byId('printBtn').setAttribute('aria-disabled', String(Boolean(invalid)));
  byId('formStatus').textContent = invalid ? 'Revisa «'+(invalid.getAttribute('aria-label') || 'Contactos dobles libres para laptops')+'». Los resultados visibles corresponden al último escenario válido.' : '';
  if (invalid) return;
  const outletLimit = laptopEnabled ? 2*val('doubleOutlets') : 0;
  const requestedLaptops = loads.filter(item=>item[9]).map(item=>laptopEnabled ? val('l'+item[9]+'_0') : 0);
  const connectedLaptops = allocateOutlets(requestedLaptops,outletLimit);
  const consumers = loads.map((item,i) => {
    const profile = item[9];
    const key = profile || i-3;
    const name = profile ? byId('name'+key).value.trim() || item[0] : item[0];
    const [configured,w,h,sim] = [0,1,2,3].map(j=>val('l'+key+'_'+j));
    const enabled=byId('device'+(profile?0:i-3)).checked;
    const qty=profile?connectedLaptops[i]:enabled?configured:0;
    byId('l'+key+'_0').closest('tr').hidden=!enabled;
    const energy = qty*w*h/1000;
    set('energy'+key,format(energy)+(profile?'<small>'+qty+' conectadas</small>':''));
    return {name,profile,qty,w,h,sim,energy,peak:qty*w*sim/100000,backup:byId('b'+key).checked};
  });
  const laptops = consumers.filter(c=>c.profile);
  const laptopCount = sum(laptops.map(c=>c.qty));
  const laptopEnergy = sum(laptops.map(c=>c.energy));
  const registeredLaptops = sum(requestedLaptops);
  const laptopSummary = laptopEnabled ? '<b>'+laptopCount+' de '+registeredLaptops+' laptops conectadas</b> · '+
    val('doubleOutlets')+' contactos dobles libres ('+outletLimit+' enchufes) · '+format(laptopEnergy)+' kWh/día.' : '';
  set('scenarioResult',laptopSummary+(laptopCount<registeredLaptops?' El simulador reparte las tomas proporcionalmente entre los perfiles.':''));
  const daily = sum(consumers.map(c=>c.energy));
  const peak = sum(consumers.map(c=>c.peak));
  const installed = sum(consumers.map(c=>c.qty*c.w))/1000;
  const backupPeak = sum(consumers.filter(c=>c.backup).map(c=>c.peak));
  const annual = daily*val('days');
  const factor = val('hsp')*val('pr')/100;
  const target = daily*val('goal')/100;
  const batteryEfficiency = val('eff')/100;
  const capacity = cell ? Math.min(cell.kwh*val('dod')/100,cell.usable)*batteryEfficiency : 0;
  const unitBatteryKw = cell ? cell.dcKw*batteryEfficiency : 0;
  const candidateCounts = inverter=>Array.from({length:48},(_,i)=>i+1)
    .filter(n=>grouping(n,unitsFor(n,inverter),inverter,p));
  const countForTarget = inverter=>{
    const candidates = candidateCounts(inverter);
    return target>0 ? candidates.find(n=>Math.min(n*p.w/1000*factor,unitsFor(n,inverter)*inverter.kw*val('hsp'))>=target)
      ?? candidates.at(-1) ?? 0 : 0;
  };
  if (automatic) {
    const count = countForTarget(inv);
    byId('qty0').value = count;
    byId('qty1').value = unitsFor(count,inv);
    byId('qty2').value = count&&cell ? Math.min(cell.max,Math.max(1,Math.ceil(backupPeak*val('aut')/capacity),Math.ceil(backupPeak/unitBatteryKw))) : 0;
    byId('qty3').value = byId('qty4').value = Number(count>0);
  }
  const qty=categories.map((_,i)=>val('qty'+i));
  const [n,units,bats]=qty;
  const groupsPV=grouping(n,units,inv,p);
  const pvText='<p>'+n+' × '+p.name+' · '+format(n*p.w/1000)+' kWp. '+units+' × '+inv.name+'.</p>';
  const pvNote=groupsPV?'<p>'+ (micro?'Paneles por microinversor':'Módulos por cadena en entradas independientes')+' · '+groupsPV.join(' + ')+'.</p>':'<p class="bad">Revisa las cantidades o elige otro modelo para cumplir el rango de voltaje, corriente y potencia de entrada.</p>';
  const limit = cell ? Math.min(inv.backupKw,bats*unitBatteryKw) : 0;
  const autonomy=groupsPV&&units===1&&bats&&backupPeak>0&&backupPeak<=limit?bats*capacity/backupPeak:0;
  const batText='<p>'+ (bats&&cell?bats+' × '+cell.name+' · '+format(bats*capacity)+' kWh útiles. '+(autonomy?format(autonomy)+' h para las cargas marcadas.':backupPeak?'La demanda supera la potencia disponible o falta un arreglo compatible.':'Selecciona cargas para estimar autonomía.'):(cell?'El respaldo requiere un arreglo fotovoltaico válido y al menos una batería.':'Sin respaldo durante apagones. El inversor se desconecta de la red por protección anti-isla.'))+'</p>';
  const nominalStorage = bats*(cell?.kwh || 0);
  const bank = cell&&bats ? '<p>'+(cell.ah
    ? 'Banco en paralelo: '+format(cell.volts)+' V nominales · '+bats*cell.ah+' Ah'
    : 'Banco modular APX con módulo de potencia: '+cell.volts+' V nominales')+
    ' · '+format(nominalStorage)+' kWh nominales · límite CA estimado '+format(limit)+' kW. '+(cell.condition || '')+'</p>' : '';
  const chainInfo=groupsPV?'<p>Por '+(micro?'panel y entrada del microinversor':'cadena y entrada MPPT independiente')+': '+(micro?[1]:groupsPV).map((length,i)=>{
    const e=electrical(length,p);
    return (micro?'':('MPPT '+(i+1)+' · '))+format(length*p.vmp)+' Vmp STC · '+format(e.vocCold)+' V Voc en frío · '+format(e.vmpHot)+'–'+format(e.vmpCold)+' V MPPT estimados · '+format(p.imp)+' A Imp · '+format(e.isc)+' A Isc con margen';
  }).join('<br>')+'.</p>':'';
  const checks=[[!!groupsPV,'Distribución de módulos, potencia y límites de entrada del inversor'],[!cell || !!autonomy,'Potencia continua de las cargas de respaldo dentro del límite estimado'],[!!qty[3]&&!!qty[4],'Presupuesto con materiales e instalación']];
  const checkList=checks.map(([ok,t])=>'<li class="'+(ok?'ok':'bad')+'">'+(ok?'Cumple · ':'Revisar · ')+t+'</li>').join('');
  set('checks',checkList);set('pvOutput',pvText+pvNote+chainInfo);set('batOutput',batText+bank);
  const technical=groupsPV?groupsPV.map(k=>'<div class="chain">'+'<span class="module"></span>'.repeat(k)+'</div>').join(''):'<div class="chain">'+'<span class="module"></span>'.repeat(n)+'</div>';
  set('layout','<div class="graphic"><h3>Tu montaje en el simulador</h3><b>'+n+' paneles · '+p.name+'</b><div class="chains">'+technical+'</div><div class="equipment"><div><strong>'+units+' × '+inv.name+'</strong>'+format(units*inv.kw)+' kW CA</div><div><strong>'+(bats&&cell?bats+' × '+cell.name:'Sin batería')+'</strong>'+format(nominalStorage)+' kWh</div></div><small>Dispositivos del aula</small>'+consumers.filter(c=>c.qty).map(c=>'<span class="unit-tag">'+c.qty+' × '+safe(c.name)+'</span>').join('')+'</div>');
  const fromUsd = item => item ? item.usd*val('fx')*taxFactor : 0;
  const prices=[fromUsd(p),fromUsd(inv),fromUsd(cell),val('parts'),val('labor')];
  const quoteSku = item => item ? model(item.name,item.id)+'<br>Syscom · USD '+format(item.usd)+' + IVA' : 'Sin batería';
  const skus=[quoteSku(p),quoteSku(inv),quoteSku(cell),'Estimación editable','Estimación editable'];
  const baseCost = val('parts')+val('labor');
  const rows=categories.map((name,i)=>{
    set('sku'+i,skus[i]);set('price'+i,money(prices[i]));set('subtotal'+i,money(prices[i]*qty[i]));
    return [name+'<br>'+skus[i],qty[i],money(prices[i]),money(prices[i]*qty[i])];
  }).filter(row=>row[1]>0);
  const accessories = cell&&bats ? cell.accessories || [] : [];
  const accessoryCost = sum(accessories.map(fromUsd));
  for (const item of accessories) {
    rows.push(['Accesorio de respaldo<br>'+quoteSku(item),1,money(fromUsd(item)),money(fromUsd(item))]);
  }
  byId('accessoryRows').innerHTML = accessories.map(item=>'<tr><th>'+quoteSku(item)+'</th><td>1</td><td>'+
    money(fromUsd(item))+'</td><td>'+money(fromUsd(item))+'</td></tr>').join('');
  const evaluate=(count,invQty,unit,investment,valid)=>{
    const generation=valid?Math.min(count*p.w/1000*factor,invQty*unit.kw*val('hsp')):0;
    const direct=Math.min(daily,generation*val('use')/100)*Math.min(val('days'),val('solarDays'));
    const annualPV=generation*val('solarDays');
    const balance=byId('settlement').value==='net'?Math.min(Math.max(0,annualPV-direct),Math.max(0,annual-direct)+val('otherKwh')):0;
    const avoided=direct+balance;
    const savings=avoided*val('tariff');
    return {generation,annualPV,direct,balance,avoided,savings,years:savings>0&&investment>0?investment/savings:null,investment};
  };
  const total=sum(qty.map((q,i)=>q*prices[i]))+accessoryCost;
  const current=evaluate(n,units,inv,total,groupsPV);
  const years=x=>x.years?format(x.years,1)+' años':'Sin recuperación estimable';
  const gen=current.generation;
  liveData={consumers, generation: gen, inverterAc:units*inv.kw, batteryLimit:groupsPV?limit:0, autonomy};
  updateFlow(liveData);
  set('investmentMetrics',metrics([
    ['Inversión estimada',money(total)],['Ahorro anual',money(current.savings)],
    ['Recuperación simple',checks.every(c=>c[0])?years(current):'Revisar montaje']
  ]));
  const cashBars = returnBars(current); 
  set('cashChart', cashBars);
  const budgetNote='<p>Generación anual: '+format(current.annualPV,0)+' kWh · Consumo solar directo del aula: '+format(current.direct,0)+' kWh · Energía adicional aprovechada o compensada en el medidor: '+format(current.balance,0)+' kWh.</p>';
  const accounting='<p>Escenario: '+byId('settlement').selectedOptions[0].text+'. Consumo adicional del medidor: '+format(byId('otherKwh').disabled?0:val('otherKwh'))+' kWh/año. Solo se valoran cargos variables por energía.</p>';
  const ecoText=budgetNote+accounting+'<p><b>Inversión solar: '+money(total)+'</b> · Ahorro estimado: '+money(current.savings)+'/año ('+format(current.avoided)+' kWh/año).</p><p>Recuperación simple: <b>'+(checks.every(c=>c[0])?years(current):'Pendiente de completar la configuración')+'</b>.</p>';
  set('ecoOutput',ecoText);set('quoteProgress','Lista Syscom consultada el '+sourceDate+' · Importes con IVA · Tipo de cambio de simulación: '+format(val('fx'))+' MXN/USD. Existencia y precio final por confirmar.');
  set('solarSummary','<b>'+format(gen)+' kWh de generación por día solar</b> · '+format(daily)+' kWh de consumo por día de clase.'+batText+(gen<target?' La generación queda por debajo de la meta diaria.':''));
  const plans = [
    {label:'Microinversores sin batería',key:'micro',count:countForTarget(inverters.micro)},
    {label:'Inversor de cadena sin batería',key:'mic',count:countForTarget(inverters.mic)},
    {label:'Híbrido con batería de respaldo',key:'hybrid',count:countForTarget(inverters.hybrid),cellKey:'v5'}
  ];
  if (candidateCounts(inverters.xh).length) {
    plans.push({label:'Híbrido Growatt con almacenamiento APX',key:'xh',count:countForTarget(inverters.xh),cellKey:'apx'});
  }
  const planCards = plans.filter(plan=>plan.count>0).map(({label,key,count,cellKey})=>{
    const unit = inverters[key];
    const q = unitsFor(count,unit);
    const battery = cellKey ? cells[cellKey] : null;
    const batteryCapacity = battery ? Math.min(battery.kwh*val('dod')/100,battery.usable)*batteryEfficiency : 0;
    const batteries = battery ? Math.min(battery.max,Math.max(1,Math.ceil(backupPeak*val('aut')/batteryCapacity),
      Math.ceil(backupPeak/(battery.dcKw*batteryEfficiency)))) : 0;
    const extras = sum((battery?.accessories || []).map(fromUsd));
    const cost = count*fromUsd(p)+q*fromUsd(unit)+batteries*fromUsd(battery)+extras+baseCost;
    const result = evaluate(count,q,unit,cost,true);
    const note = batteries && backupPeak>Math.min(unit.backupKw,batteries*battery.dcKw*batteryEfficiency)
      ? '<p class="bad">Revisar la potencia de respaldo.</p>' : '';
    return '<article><h4>'+label+'</h4><strong>'+years(result)+'</strong><p>'+money(cost)+' de inversión<br>'+
      money(result.savings)+'/año de ahorro</p><p>'+count+' paneles · '+q+' inversor(es) · '+batteries+' batería(s)</p>'+
      note+'<button type="button" data-plan="'+[count,q,batteries,key,cellKey || ''].join(',')+'">Usar esta opción</button></article>';
  }).join('');
  set('alternatives',planCards ? '<p>Comparación con el mismo panel, tarifa y calendario.</p><div class="compare">'+planCards+'</div>'
    : '<p>Agrega consumo y elige un panel compatible para comparar configuraciones.</p>');
  set('metrics',metrics([['Demanda simultánea',format(peak)+' kW'],['Carga instalada',format(installed)+' kW'],['Consumo escolar',format(daily)+' kWh/día'],['Generación estimada',format(gen)+' kWh/día']]));
  const biggest = Math.max(.001,...consumers.map(c=>c.energy));
  const bars = consumers.filter(c=>c.qty).map(c=>'<div class="bar"><span>'+safe(c.name)+'</span><span class="track"><span class="fill" style="width:'+100*c.energy/biggest+'%"></span></span><b>'+format(c.energy)+' kWh</b></div>').join('');
  set('chart',bars);
  const brandMarkup = byId('brandAsset').innerHTML;
  const loadRows = consumers.filter(c=>c.qty).map(c=>[safe(c.name),c.qty,format(c.w),format(c.h),format(c.sim)+'%',c.backup?'Sí':'—',format(c.energy)]);
  set('report','<div class="brand">'+brandMarkup+'</div><h1>Propuesta fotovoltaica</h1><p><b>'+safe(byId('client').value)+'</b><br>'+'Cliente: '+safe(byId('customerName').value.trim() || 'Por definir')+'</p>'+developmentCredit+
  '<h2>Resumen ejecutivo</h2><p>El aula presenta una demanda simultánea de '+format(peak)+' kW y un consumo de '+format(annual)+' kWh en '+val('days')+' días de clase. La red complementa la generación fotovoltaica durante las clases.</p>'+
  '<h2>Consumo del aula</h2><p>'+laptopSummary+'</p>'+table(['Equipo','Cantidad','W/u','h/día','Simult.','Respaldo','kWh/día'],loadRows)+'<div class="report-chart">'+bars+'</div>'+
  '<h2>Dimensionamiento y compatibilidad</h2>'+pvText+pvNote+chainInfo+batText+bank+'<ul>'+checkList+'</ul>'+
  '<h2>Presupuesto y recuperación</h2><p>Estimación en MXN con IVA. Los precios de equipo son referencias públicas de lista de Syscom. Los precios de materiales e instalación se capturan localmente.</p><p>Cotización '+safe(byId('quoteDate').value || 'pendiente de fecha')+' · Consulta de catálogo Syscom '+sourceDate+' · '+format(val('fx'))+' MXN/USD.</p>'+table(['Partida / ficha','Cantidad','Precio unitario','Importe'],rows)+ecoText+cashBars+
  '<h2>Supuestos y referencias</h2><p>HSP '+format(val('hsp'))+' · rendimiento '+val('pr')+'% · aprovechamiento anual '+val('use')+'% · '+val('solarDays')+' días solares/año · profundidad de descarga '+val('dod')+'% · eficiencia de respaldo '+val('eff')+'% · tarifa '+(Number.isFinite(val('tariff'))?money(val('tariff'))+'/kWh':'pendiente')+'.</p><p>'+climateNote+' Proyector Epson con ficha del fabricante. Los consumos estimados se identifican en el simulador. Dimensionamiento preliminar. Confirma tensión, fases y requisitos de CFE. Se aplicó margen de 3% a Voc e Isc y una corrección aproximada de Vmp de −0.34%/°C. Se considera producción frontal del módulo, sin ganancia bifacial.</p><ul>'+references.map(([label,url])=>'<li>'+link(label,url)+'</li>').join('')+'</ul>');
}
let liveData;
byId('hourChart').addEventListener('click', event=>{
  const button=event.target.closest('[data-hour]');
  if(!button || !liveData) return;
  byId('hour').value=button.dataset.hour;
  updateFlow(liveData);
  byId('hourChart').querySelector('[data-hour="'+button.dataset.hour+'"]').focus();
  save();
});
set('referenceList',references.map(([label,url])=>'<li>'+link(label,url)+'</li>').join(''));
const storageKey = 'solarpro-web-v1';
function save() {
  try {
    const settings = Object.fromEntries([...form.querySelectorAll('input,select')].map(input=>[input.id,input.type==='checkbox'?input.checked:input.value]));
    localStorage.setItem(storageKey,JSON.stringify(settings));
  } catch {}
}
try {
  const settings=JSON.parse(localStorage.getItem(storageKey)||'{}');
  if(!settings.storageMode && cells[settings.cell] && inverters[settings.inv]?.storage) settings.storageMode='on';
  for (const [id,value] of Object.entries(settings)) {
    const input = byId(id);
    if (!input || !input.matches('input,select') || !form.contains(input)) continue;
    if (input.type==='checkbox') input.checked = value;
    else input.value = value;
  }
} catch {}
form.addEventListener('submit',event=>event.preventDefault());
form.addEventListener('input',event=>{
 if(['hour','outage'].includes(event.target.id)){if(liveData)updateFlow(liveData);save();return;}
 if(/^qty[0-4]$/.test(event.target.id)) byId('sizing').value='manual';
 if(event.target.id==='storageMode' && event.target.value==='on'){
   if(!inverters[byId('inv').value].storage) byId('inv').value='hybrid';
   if(!val('qty2')) byId('qty2').value=1;
 }
 if(event.target.id==='inv' && !inverters[event.target.value].storage) byId('storageMode').value='off';
 if(event.target.id==='cell' || event.target.id==='inv'){
   const available = inverters[byId('inv').value].storage;
   const selected = available?.includes(byId('cell').value)?byId('cell').value:available?.[0];
   if (selected && val('qty2')>cells[selected].max) byId('qty2').value=cells[selected].max;
 }
 render();save();
});
byId('alternatives').addEventListener('click',event=>{
 const btn=event.target.closest('[data-plan]');if(!btn)return;
 const [n,q,b,inv,cellKey]=btn.dataset.plan.split(',');
 byId('sizing').value='manual';byId('inv').value=inv;byId('storageMode').value=cellKey?'on':'off';
 if(cellKey) byId('cell').value=cellKey;
 [n,q,b,1,1].forEach((v,i)=>byId('qty'+i).value=v);render();save();byId('ecoOutput').scrollIntoView({block:'center'});
});
form.addEventListener('reset',()=>setTimeout(()=>{render();save()},0));
byId('printBtn').addEventListener('click',()=>{
  const invalid = form.querySelector('input:invalid:not(:disabled)');
  if (invalid) {
    const details = invalid.closest('details');
    if (details) details.open=true;
  }
  if (form.reportValidity()) {render();window.print();}
});
set('headerLogo',byId('brandAsset').innerHTML);
render();

'use strict';
// NADİR TÜRLER KATMANI. Site herkese açık olduğu için tam konum yazılmaz: her tür, içinde kayıtlı olduğu 10 km × 10 km'lik UTM karesiyle gösterilir.
// Bu dosyaya nokta koordinatı EKLEMEYİN.
const NADIR=[['Erzincan sütotu','Sonchus erzincanicus'],['Keşiş nakılı','Silene azirensis'],['Morkıyışak','Silene dumanii'],['Kıral emziği','Onosma beyazoglui'],['İliç handoğu','Rhabdosciadium urusakii'],['Dağ güzeli','Scrophularia fatmae'],['Püskül','Ferulago glareosa'],['','Scrophularia erzincanica'],['','Silene nerimaniae']];
// [türlerin sırası, karenin köşeleri]
const TUR_KARE=[
 [[4,8],[[39.2979,38.4201],[39.2985,38.5361],[39.3886,38.5355],[39.3880,38.4194]]],
 [[3],[[39.4787,38.5349],[39.4791,38.6512],[39.5692,38.6507],[39.5688,38.5343]]],
 [[3],[[39.5688,38.5343],[39.5692,38.6507],[39.6593,38.6503],[39.6589,38.5337]]],
 [[8],[[39.3890,38.6516],[39.3893,38.7678],[39.4794,38.7675],[39.4791,38.6512]]],
 [[2,8],[[39.8395,38.6494],[39.8398,38.7662],[39.9299,38.7659],[39.9296,38.6489]]],
 [[3,7,8],[[39.4794,38.7675],[39.4795,38.8837],[39.5696,38.8836],[39.5695,38.7672]]],
 [[7,8],[[39.4795,38.8837],[39.4796,39.0000],[39.5697,39.0000],[39.5696,38.8836]]],
 [[7,8],[[39.8399,39.1169],[39.8398,39.2338],[39.9299,39.2341],[39.9300,39.1170]]],
 [[6],[[39.5695,39.2328],[39.5692,39.3493],[39.6593,39.3497],[39.6596,39.2331]]],
 [[7,8],[[39.8398,39.2338],[39.8395,39.3506],[39.9296,39.3511],[39.9299,39.2341]]],
 [[0],[[39.6593,39.3497],[39.6589,39.4663],[39.7490,39.4669],[39.7494,39.3502]]],
 [[0],[[39.7494,39.3502],[39.7490,39.4669],[39.8391,39.4675],[39.8395,39.3506]]],
 [[5],[[39.5688,39.4657],[39.5682,39.5821],[39.6583,39.5829],[39.6589,39.4663]]],
 [[0],[[39.6589,39.4663],[39.6583,39.5829],[39.7484,39.5836],[39.7490,39.4669]]],
 [[0],[[39.5682,39.5821],[39.5676,39.6985],[39.6577,39.6994],[39.6583,39.5829]]],
 [[0],[[39.6583,39.5829],[39.6577,39.6994],[39.7478,39.7003],[39.7484,39.5836]]],
 [[7,8],[[39.7484,39.5836],[39.7478,39.7003],[39.8379,39.7012],[39.8385,39.5844]]],
 [[1,2],[[39.7478,39.7003],[39.7470,39.8170],[39.8371,39.8181],[39.8379,39.7012]]]];
const TUR_NOT='<p class="soluk">Bitki bu karenin bir yerinde kayıtlıdır. Kare 10 km × 10 km’dir. Toplanmasın diye tam yeri gösterilmez. Kare, bitkinin her yerde bulunduğu anlamına gelmez.</p>';
const turSatir=i=>`<tr><td><b>${NADIR[i][0]||'Türkçe adı doğrulanamadı'}</b><br><em class="soluk">${NADIR[i][1]}</em></td></tr>`;
const turPencere=(b,l)=>pencere('turler',b,`<table>${l.map(turSatir).join('')}</table>${TUR_NOT}`);
const turKareler=TUR_KARE.map(([t,k])=>L.polygon(k,{renderer:ciz,color:t.includes(0)?'#1f5fd6':'#3d4d49',weight:2,fillColor:t.includes(0)?'#1f5fd6':'#3d4d49',fillOpacity:t.includes(0)?.2:.16}).on('click',()=>{if(!cizim)turPencere(t.length>1?`Bu karede ${t.length} nadir tür`:'Bu karede bir nadir tür',t)}));
VEKTOR.turler=['Nadir türler (10 km’lik kareler)',L.layerGroup(turKareler),0];
// Uygulamanın haritası yalnız sazlığı gösterir. Katman açılınca bütün kareler görünsün diye harita genişler, kapanınca eski hâline döner.
const DAR=hr.options.maxBounds,TUR_SINIR=L.latLngBounds(TUR_KARE.flatMap(k=>k[1]));
const turSigdir=()=>hr.fitBounds(TUR_SINIR,{paddingTopLeft:[14,56],paddingBottomRight:[14,76],animate:false});
VEKTOR.turler[1].on('add',()=>{hr.setMaxBounds(TUR_SINIR.pad(.6));hr.setMinZoom(7);turSigdir();turKareler.forEach(k=>k.bringToBack())});
VEKTOR.turler[1].on('remove',()=>{hr.fitBounds(L.latLngBounds(KATMAN.sinir[0]),{paddingTopLeft:[14,20],paddingBottomRight:[14,76],animate:false});hr.setMinZoom(12);hr.setMaxBounds(DAR)});
function turGoster(){const g=VEKTOR.turler[1];hr.hasLayer(g)?turSigdir():g.addTo(hr);boya()}

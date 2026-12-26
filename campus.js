// Coordinates use WGS84. The local OpenStreetMap extract lets visitors use the map offline.
(() => {
  const hall = [37.56185, 126.93614];
  const bounds = L.latLngBounds([[37.5591,126.9319],[37.5649,126.9407]]);
  const el = document.getElementById('campus-map');
  const map = L.map(el, {
    attributionControl: false, zoomControl: false, scrollWheelZoom: false,
    zoomSnap: 0.1, zoomDelta: 0.7, maxZoom: 20,
    maxBounds: bounds, maxBoundsViscosity: 1
  });
  const home = () => {
    const minZoom = Math.ceil(map.getBoundsZoom(bounds,true)*10)/10;
    map.setMinZoom(minZoom);
    const compact = el.clientHeight < 440;
    const view = compact ? [37.5617, hall[1]] : hall;
    map.setView(view, Math.max(compact ? 17 : 17.15, minZoom + 0.2), {animate:false});
  };
  home();
  L.imageOverlay('campus.svg', bounds, {alt:'Yonsei University, Sinchon Campus'}).addTo(map);
  L.control.zoom({position:'topright'}).addTo(map);
  L.control.scale({imperial:false, maxWidth:90}).addTo(map);
  L.control.attribution({prefix:false}).addTo(map)
    .addAttribution('<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> · <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>');
  const markers = [
    [37.560416,126.93678,'Main Gate',0],
    [37.56087,126.93535,'Engineering<br>Research Park',0],
    [37.56172,126.93512,'Hall 3',0],
    [37.56179,126.93672,'Hall 1',0],
    [37.56230,126.93519,'Hall 2',17.9],
    [37.56233,126.93353,'Athletic Field',0],
    [37.56103,126.93417,'Baseball Field',17.4],
    [37.56207,126.93813,'Centennial Hall',0],
    [37.56115,126.93853,'Yonsei Cancer<br>Hospital',0],
    [37.56364,126.93684,'Central Library',0],
    [37.5635,126.93823,'Student Union',0],
    [37.56314,126.93567,'Gymnasium',0],
    [37.56273,126.9364,'Hangeultap Park',18.4],
    [37.56137,126.93327,'South Gate',17.6],
    [37.56000,126.93717,'Seongsan-ro',0],
    [37.56143,126.93707,'Baegyang-ro',18.4]
  ].map(([lat,lng,text,z]) => {
    const label = L.divIcon({className:'map-label',html:'<span>'+text+'</span>',iconSize:[0,0]});
    return {label:L.marker([lat,lng],{icon:label,interactive:false,keyboard:false}),z};
  });
  const update = () => markers.forEach(({label,z}) => {
    if (map.getZoom() >= z) label.addTo(map);
    else label.remove();
  });
  map.on('zoomend',update);
  update();
  const pin = L.divIcon({
    className:'hall-pin', iconSize:[36,43],iconAnchor:[18,43],
    html:'<span>Engineering Hall 4<small lang="ko">제4공학관 · 124</small></span><svg viewBox="0 0 36 43" aria-hidden="true"><path d="M18 41 Q2 26 2 17 A16 16 0 1 1 34 17 Q34 26 18 41Z" fill="#003876" stroke="white" stroke-width="2"/><circle fill="white" cx="18" cy="17" r="6"/></svg>'
  });
  L.marker(hall,{icon:pin,zIndexOffset:1000,title:'Zoom to Engineering Hall 4',alt:'Engineering Hall 4, building 124'})
   .addTo(map).on('click',()=>map.setView(hall,19));
  document.getElementById('map-reset').addEventListener('click',home);
  window.addEventListener('resize',()=>{map.invalidateSize();home()});
})();

// Datos simulados
const datos = {
  aqi: 78,
  pm25: 26.4,
  weather: 'Parcialmente nublado, 22 °C',
  forecastPM: [24,27,29,31,28,26]
};

// Clasificar AQI
function clasificarAQI(aqi){
  if(aqi<=50) return {txt:'Bueno', css:'good'};
  if(aqi<=100) return {txt:'Moderado', css:'moderate'};
  return {txt:'Malo', css:'unhealthy'};
}

// Actualizar tarjetas y gráfica
function updateUI(){
  document.getElementById('pm').textContent = datos.pm25 + ' µg/m³';
  document.getElementById('weather').textContent = datos.weather;

  const clas = clasificarAQI(datos.aqi);
  document.getElementById('aqi').textContent = datos.aqi;
  const badge = document.getElementById('aqiBadge');
  badge.textContent = clas.txt;
  badge.className = 'badge ' + clas.css;

  new Chart(document.getElementById('forecast'), {
    type:'line',
    data:{
      labels:['1h','2h','3h','4h','5h','6h'],
      datasets:[{
        label:'PM2.5 (µg/m³)',
        data:datos.forecastPM,
        borderColor:'#2563eb',
        backgroundColor:'rgba(37,99,235,0.2)',
        fill:true,
        tension:0.3
      }]
    },
    options:{
      responsive:true,
      scales:{ y:{ beginAtZero:true } }
    }
  });
}

// Mapa Leaflet
const LAT=19.0433, LON=-98.2019;
const map=L.map('map').setView([LAT,LON],11);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
  attribution:'&copy; OpenStreetMap'
}).addTo(map);
L.marker([LAT,LON]).addTo(map).bindPopup('Centro Puebla');

// Navegación lateral
document.querySelectorAll('#navLinks .nav-item').forEach(item=>{
  item.addEventListener('click', ()=>{
    document.querySelectorAll('#navLinks .nav-item').forEach(i=>i.classList.remove('active'));
    item.classList.add('active');
    document.getElementById('sectionTitle').textContent = item.dataset.section;
  });
});

// Inicializa
updateUI();

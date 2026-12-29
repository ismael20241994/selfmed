// formula de Haversine
export function getDistance(lat1,lon1,lat2){ 
    const R = 6371; // raio da terra em km
    const latitude2 = Number(lat2.lat)
    const longitude2 = Number(lat2.lon);
    
    const dLat = (latitude2-lat1)*Math.PI/180;
    const dLon = (longitude2-lon1)*Math.PI/180;
    const a =
        Math.sin(dLat/2)*Math.sign(dLat/2)+
        Math.cos(lat1*Math.PI/180)*
        Math.cos(latitude2*Math.PI/180)*
        Math.sin(dLon/2)*
        Math.sin(dLon/2);
    const c = 2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
    const b = R*c; // distancia em km
    return b;
}

export function getTime(distanceKm, speedmH=40){
  const hours = distanceKm/speedmH;
  return hours*60; // minutos
}
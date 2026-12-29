import { useEffect} from 'react';
export function ManegerGeolocation(arg){
    useEffect(()=>{alert('Habilitar serviço de localização em seu dispositivo para usuar este recurso!')},[])
   if(arg.loading){
    return  {loading: true, lat:null, lon:null}
   };
    if(!arg.coordinates) return {loading:true}
   const data = {lat: arg.coordinates.latitude, lon: arg.coordinates.longitude}
   return {loading:false, lat: data.lat, lon: data.lon};
   
}
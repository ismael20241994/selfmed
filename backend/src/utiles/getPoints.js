import { getDistance } from "./getDistance.js";
export async function encontrarMaisProximo(pontos,lat,lon) {
    if(pontos.length === 0) return {empty: true} // retornar se o arrar 'Postos' estiver vasio.
    return pontos.reduce((maisProximo,atual)=>{
        const distanciaAtual = getDistance(lat,lon,atual);
        const distanciaMenor = getDistance(lat,lon,maisProximo);
        return distanciaAtual < distanciaMenor ? atual : maisProximo
    });

    /* let maisProximo = null;
    let menorDistancia = Infinity; // menor valor possivel

    pontos.forEach(ponto => {
        const distancia = getDistance(
            lat,
            lon,
            ponto.lat,
            ponto.lon
        );
        
        if(distancia < menorDistancia){
            menorDistancia = distancia;
            maisProximo= ponto
        }
    });

    return{
        ponto: maisProximo,
        distancia:menorDistancia
    };*/
}
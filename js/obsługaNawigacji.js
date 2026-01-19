import { ZapisDoPDF } from './generowaniePDF.js';
import { dropZONE } from './main.js';
import { UruchomHistoriaModal } from './rejestracjaLogin.js'
import { Wyloguj } from './rejestracjaLogin.js'

export function ObslugaNawigacjiGenerowanie(){
    const sekcjaResetu = document.getElementById("przyciskResetu");
    sekcjaResetu.classList.remove('hidden');
    const sekcjaPDF = document.getElementById("zapiszDoPDF");
    sekcjaPDF.classList.remove('hidden');
    const przyciskResetu = document.getElementById("resetuj");
    przyciskResetu.addEventListener('click', ObslugaNawigacjiStartowa);
    const zapiszDoPDF = document.getElementById("PDF");
    zapiszDoPDF.addEventListener('click', ZapisDoPDF);

    stronaStartowa.classList.add('hidden');
    stronaRaportu.classList.remove('hidden');
}
export function ObslugaNawigacjiStartowa(){
    const sekcjaResetu = document.getElementById("przyciskResetu");
    const sekcjaPDF = document.getElementById("zapiszDoPDF");
    stronaRaportu.classList.add('hidden');
    stronaStartowa.classList.remove('hidden');
    sekcjaResetu.classList.add('hidden');
    sekcjaPDF.classList.add('hidden');
    document.getElementById("sekcjaSzczegolow").innerHTML = "";
    dropZONE.removeAllFiles(true);
}
export function ObslugaNawigacjiUrzMobilne(){
    const przycisk = document.getElementById("rozwinMenu");
    przycisk.addEventListener("click", ()=>{
        const menu = document.getElementById("menuNawigacji");
        menu.classList.toggle('hidden');
    });
}

export function ZalogowanyObsługaMenu(nazwa){
    const przyciskRej = document.getElementById("przyciskRejestracja");
    const przyciskLog = document.getElementById("przyciskLogowanie");
    przyciskRej.classList.add('hidden');
    przyciskLog.classList.add('hidden');

    const nazwaUz = document.getElementById("nazwaUz");
    nazwaUz.classList.remove("hidden");
    nazwaUz.innerHTML = nazwa;

    const wyloguj = document.getElementById('przycickWyloguj');
    wyloguj.classList.remove("hidden");
    wyloguj.addEventListener('click', Wyloguj);


    const historia = document.getElementById("przyciskHistoria");
    historia.classList.remove("hidden");
    historia.addEventListener('click', UruchomHistoriaModal);
}
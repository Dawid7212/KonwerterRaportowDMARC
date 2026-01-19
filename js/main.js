import 'dropzone/dist/dropzone.css';
import Dropzone from 'dropzone';
import JSZip from 'jszip';
import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import {Parsowanie} from './obslugaDanych.js';
import {GenerowanieRaportuGraficznego} from './generowanieRaportu.js';
import { magazyn } from './magazyn.js';
import { rejestracja } from './rejestracjaLogin.js';
import { logowanie } from './rejestracjaLogin.js';
import {ObslugaNawigacjiUrzMobilne} from './obsługaNawigacji.js';
import {przekazDaneNaSerwer} from './rejestracjaLogin.js'
ObslugaNawigacjiUrzMobilne();
rejestracja();
logowanie();

Chart.register(ChartDataLabels);

Dropzone.autoDiscover = false;
export let dropZONE = new Dropzone("#my-form",{
    dictDefaultMessage: "<br/><br/>⊕ <br/> Dodaj pliki <br/> Przeciągnij i upuść lub kliknij aby wybrać<br/><br/><br/>",
    url: "/upload",
    autoProcessQueue: false,
    acceptedFiles:  ".xml,.zip",
    addRemoveLinks: true,
    dictRemoveFile: "Usuń",
    maxFilesize: 256
});

document.getElementById('przeslijPliki').addEventListener('click', async ()=>{
    const files = dropZONE.getAcceptedFiles();
    if(files.length < 1){
        alert('Najpierw dodaj pliki!');
        return;
    }
    magazyn.daneRaportow.length = 0;
    magazyn.daneRekordow.length = 0;
    let numerPliku =1;

    const plikiPrzetworzone = files.map(async file =>{
        const nazwaPliku=file.name.toLowerCase();
            if (nazwaPliku.endsWith('.xml')){
                    return new Promise(resolve => {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const zawartoscPliku = e.target.result; 
                        Parsowanie(zawartoscPliku, nazwaPliku, numerPliku);
                        numerPliku++;
                        resolve();
                    };
                    reader.readAsText(file); 
                });
            }
            else if (nazwaPliku.endsWith('.zip')){
                const zip = await JSZip.loadAsync(file);
                const poczekalniaPromisowZIP = [];
                zip.forEach(async function (sciezka, wypakowanyPlik) {
                    if (sciezka.endsWith('.xml')) {
                        poczekalniaPromisowZIP.push(
                            wypakowanyPlik.async('string').then(function(zawartoscPliku2) {
                                Parsowanie(zawartoscPliku2, wypakowanyPlik.name, numerPliku);
                                numerPliku++;
                            })
                        );
                    }
                    else{
                        poczekalniaPromisowZIP.push(Promise.resolve());
                    }
                });
                await Promise.all(poczekalniaPromisowZIP);
            }
            else{
                return Promise.resolve();
            }                     
        });
        await Promise.all(plikiPrzetworzone );
        if(magazyn.daneRaportow.length > 0){
            GenerowanieRaportuGraficznego();
            przekazDaneNaSerwer();
        }
        else{
            alert("Wprowadzono pliki niezawierające raportów dmarc !");
        }
});
import Chart from 'chart.js/auto';
import { magazyn } from "./magazyn.js";
import {AgregacjaRaportowPolityka , AgregacjaRekordow} from './obslugaDanych.js';
import {WyswietlanieTekstowe} from './generowanieDanychTekst.js';
import {ObslugaNawigacjiGenerowanie} from './obsługaNawigacji.js'


let daneRaportow =magazyn.daneRaportow;
let daneRekordow =magazyn.daneRekordow;
let wykresDomeny = null;
let wykresWynikDMARC = null;
let wykresDKIM = null;
let wykresSPF = null;
let wykresDNI = null;



export function GenerowanieRaportuGraficznego(){
    ObslugaNawigacjiGenerowanie();

    /////////////////////////////////////////////////////////////
    ////Tytuł raportu
    let sekcjaTytulowa = document.getElementById('tytul');
    const data = new Date().toLocaleString("pl-PL");

    let raportDatyPoczatkowej = daneRaportow[0]; 
    let dataPoczatkowa = daneRaportow[0].dataPoczatek;
    for (let i = 1; i < daneRaportow.length; i++) {
        if (daneRaportow[i].dataPoczatek2 < raportDatyPoczatkowej.dataPoczatek2) {
            raportDatyPoczatkowej = daneRaportow[i];
            dataPoczatkowa = daneRaportow[i].dataPoczatek;
        }
    }


    let raportDatyKoncowej = daneRaportow[0]; 
    let dataKoncowa = daneRaportow[0].dataKoniec;
    for (let i = 1; i < daneRaportow.length; i++) {
        if (daneRaportow[i].dataKoniec2 > raportDatyKoncowej.dataKoniec2) {
            raportDatyKoncowej = daneRaportow[i];
            dataKoncowa = daneRaportow[i].dataKoniec;
        }
    }

    sekcjaTytulowa.innerHTML="<h3>Raport DMARC</h3>";
    sekcjaTytulowa.innerHTML+="<p>Przedział czasowy:"+dataPoczatkowa+" - "+dataKoncowa+" <br/>Wygenerowano dnia: "+data+" </p>";
    sekcjaTytulowa.innerHTML+="<hr>";


/////////////////////////////////////////////////////////////////////////////////////////////////
///////Wykres - liczba wysłanych wiadomości z domeny 
    const czcionkaRozmiar = window.innerWidth < 600 ? 9 : 12;
    let sortowaniePoDomenie = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.liczbaWyslanychWiadomosci>0){
            if(!sortowaniePoDomenie[rekord.nazwaDomeny]){ // jeśli tej nazwy domeny jeszcze nie ma w słowniku
                sortowaniePoDomenie[rekord.nazwaDomeny] =0; // to uwtorz pozycję - kluczem nazwa domeny, wartością 0 
            }
        sortowaniePoDomenie[rekord.nazwaDomeny] += parseInt(rekord.liczbaWyslanychWiadomosci,10);
        }
        
    });


    let wykres1 = {
        //labels: etykietki,
        datasets:[
            {
                label: "Liczba wiadomości",
                data: sortowaniePoDomenie
            }
        ]
    }

    const config1 = {
        type: "bar",
        data: wykres1,
        options:{
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
                legend:{
                    position: "top",
                    labels:{
                        font: {
                            size: czcionkaRozmiar
                        }
                    }
                },
                title:{
                    display: true,
                    text:"Liczba wysłanych wiadomości wg domeny"
                }
            },
            scales: {
                x: {
                    ticks: {
                        font: {
                            size: czcionkaRozmiar
                        }
                    }
                },
                y: {
                    ticks: {
                        font: {
                            size: czcionkaRozmiar
                        }
                    }
                }
            }
        }
    };

    const wyk1 = document.getElementById("Wykres1").getContext("2d");
    if(wykresDomeny){
        wykresDomeny.destroy();
    }
    wykresDomeny = new Chart(wyk1, config1);
    
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//WYkres wyniku DMARC

    let sortowaniePoWYnikuDMARC = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.wynikDMARC != ""){
            const wynik = rekord.wynikDMARC;
            if(!sortowaniePoWYnikuDMARC[wynik]){
                sortowaniePoWYnikuDMARC[wynik] =0;
            }
            sortowaniePoWYnikuDMARC[wynik] += parseInt(rekord.liczbaWyslanychWiadomosci, 10);
        }
    });
    let etykietkiWynikDMARC = Object.keys(sortowaniePoWYnikuDMARC);
    let daneWynikDMARC = Object.values(sortowaniePoWYnikuDMARC);

    let wykres2WynikDMARC = {
        labels: etykietkiWynikDMARC,
        datasets:[
            {
                label: "",
                data: daneWynikDMARC
            }
        ]
    }

    const configWYnikDMARC = {
        type: "doughnut",
        data: wykres2WynikDMARC,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                datalabels: {
                    formatter: (value, context) => {
                    let dane = context.chart.data.datasets[0].data;
                        let suma = dane.reduce((a, b) => a + b, 0);
                        let procentowo = (value * 100 / suma).toFixed(0) + "%";
                        return procentowo;
                    },
                    color: "#000",
                    font: {
                        weight: "bold",
                        size: 16
                    }
                },
                legend: { position: "top" },
                title: { display: true, text: "Autoryzacja DMARC" }
            }
        },
    };

    const wykWynikDMARC = document.getElementById("Wykres2").getContext("2d");
    
    if(wykresWynikDMARC){
        wykresWynikDMARC.destroy();
    }
    wykresWynikDMARC = new Chart(wykWynikDMARC, configWYnikDMARC);
    
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//WYkres wyniku DKIM
    let sortowaniePoWYnikuDKIM = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.dkim != ""){
            const wynik = rekord.dkim;
            if(!sortowaniePoWYnikuDKIM[wynik]){
                sortowaniePoWYnikuDKIM[wynik] =0;
            }
            sortowaniePoWYnikuDKIM[wynik] += parseInt(rekord.liczbaWyslanychWiadomosci, 10);
        }
    });
    let etykietkiDKIM = Object.keys(sortowaniePoWYnikuDKIM);
    let daneDKIM = Object.values(sortowaniePoWYnikuDKIM);

    let wykres3DKIM = {
        labels: etykietkiDKIM,
        datasets:[
            {
                label: "",
                data: daneDKIM
            }
        ]
    }

    const configDKIM = {
        type: "doughnut",
        data: wykres3DKIM,
        options:{
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
                datalabels: {
                    formatter: (value, context) => {
                    let dane = context.chart.data.datasets[0].data;
                        let suma = dane.reduce((a, b) => a + b, 0);
                        let procentowo = (value * 100 / suma).toFixed(0) + "%";
                        return procentowo;
                    },
                    color: "#000",
                    font: {
                        weight: "bold",
                        size: 16
                    }
                },
                legend:{position: "top"},
                title:{
                    display: true,
                    text:"Wynik DKIM"
                }
            }
        }
    };

    const wykDKIM = document.getElementById("Wykres3").getContext("2d");
    if(wykresDKIM){
        wykresDKIM.destroy();
    }
    wykresDKIM = new Chart(wykDKIM, configDKIM);
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//WYkres wyniku SPF
    let sortowaniePoWYnikuSPF = {};
    daneRekordow.forEach(rekord =>{
        if(rekord.spf !=""){
            const wynik = rekord.spf;
            if(!sortowaniePoWYnikuSPF[wynik]){
                sortowaniePoWYnikuSPF[wynik] =0;
            }
            sortowaniePoWYnikuSPF[wynik] += parseInt(rekord.liczbaWyslanychWiadomosci, 10);
        }
    });
    let etykietkiSPF = Object.keys(sortowaniePoWYnikuSPF);
    let daneSPF = Object.values(sortowaniePoWYnikuSPF);

    let wykres4SPF = {
        labels: etykietkiSPF,
        datasets:[
            {
                label: "",
                data: daneSPF
            }
        ]
    }

    const configSPF = {
        type: "doughnut",
        data: wykres4SPF,
        options:{
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
                datalabels: {
                    formatter: (value, context) => {
                    let dane = context.chart.data.datasets[0].data;
                        let suma = dane.reduce((a, b) => a + b, 0);
                        let procentowo = (value * 100 / suma).toFixed(0) + "%";
                        return procentowo;
                    },
                    color: "#000",
                    font: {
                        weight: "bold",
                        size: 16
                    }
                },
                legend:{position: "top"},
                title:{
                    display: true,
                    text:"Wynik SPF"
                }
            }
        }
    };

    const wykSPF = document.getElementById("Wykres4").getContext("2d");
    if(wykresSPF){
        wykresSPF.destroy();
    }
    wykresSPF = new Chart(wykSPF, configSPF);
//////////////////////////////////////////////////////////////////////////////////////////////////////////////
//Wykres dni 
    let sumaWiadomosci = {};      
    let sumaAutoryzowanych = {};  

    daneRekordow.forEach(rekord => {
        if(rekord.liczbaWyslanychWiadomosci>0){
            let raport = daneRaportow.find(r => r.numerRaportu === rekord.numerRaportu);
            if (!raport){
                return;
            }
            let data = raport.dataPoczatek +" - "+raport.dataKoniec; 
            let liczba = parseInt(rekord.liczbaWyslanychWiadomosci, 10);

            sumaWiadomosci[data] = (sumaWiadomosci[data] || 0) + liczba;

            if (rekord.wynikDMARC === "none") {
                sumaAutoryzowanych[data] = (sumaAutoryzowanych[data] || 0) + liczba;
            }
        }
    });


    let wykres5dni = {
        //labels: etykietkiDni,
        datasets:[
            {
                label: "Wszystkie wiadomosci",
                data: sumaWiadomosci
            },
            {
                label: "Wiadomosci autoryzowane",
                data: sumaAutoryzowanych
            }
        ]
    }

    const configdni = {
        type: "bar",
        data: wykres5dni,
        options:{
            responsive: true,
            maintainAspectRatio: false,
            plugins:{
                legend:{
                    position: "top",
                    labels:{
                        font: {
                            size: czcionkaRozmiar
                        }
                    }
                },
                title:{
                    display: true,
                    text:"Liczba wiadomości na przestrzeni dni"
                },
            },
                scales: {
                    x: {
                        ticks: {
                            font: {
                                size: czcionkaRozmiar
                            }
                        }
                    },
                    y: {
                        ticks: {
                            font: {
                                size: czcionkaRozmiar
                            }
                        }
                    }
                }
        }
    };

    const wykDNI = document.getElementById("Wykres5").getContext("2d");
    if(wykresDNI){
        wykresDNI.destroy();
    }
    wykresDNI = new Chart(wykDNI, configdni);

/////////////////////////////////////////////////////////////////////////////////////
/////Zastosowana konfiguracja DMARC
    const politykaZagregowana = AgregacjaRaportowPolityka();
    const zastosowanaPolityka = document.getElementById("ZastosowanaPolityka");
    zastosowanaPolityka.innerHTML = "";
    zastosowanaPolityka.innerHTML+="<b>Obecna konfiguracja polityki DMARC:</b><br/>";
    for(let i = 0;i<politykaZagregowana.length; i++){
        let wiersz = politykaZagregowana[i];
        zastosowanaPolityka.innerHTML += "Nazwa domeny : "+wiersz.nazwaDomeny+"<br/>";
        zastosowanaPolityka.innerHTML += "Główna polityka : "+wiersz.politykaDomenyG+"<br/>";
        zastosowanaPolityka.innerHTML += "Polityka subdomeny : "+wiersz.politykaDomenyS+"<br/>";
        zastosowanaPolityka.innerHTML += "DKIM : "+wiersz.adkim+"<br/>";
        zastosowanaPolityka.innerHTML += "SPF : "+wiersz.spf+"<br/>";
        zastosowanaPolityka.innerHTML += "Stosuj dla : "+wiersz.procent + "% wiadomości<br/>";
        zastosowanaPolityka.innerHTML += "Polityka nieistniejących domen : "+wiersz.np+"<br/>";
        zastosowanaPolityka.innerHTML += "Ilość raportow o tej samej polityce : "+wiersz.ilosc+"<br/>";
        if(i==0 & politykaZagregowana.length>1){
            zastosowanaPolityka.innerHTML +="~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~<br/>";
        }
    }
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////Tabelka ogolna
    const rekordyPoAgregacji = AgregacjaRekordow();
    let tabelkaGlowna = 
        `<table class='table-auto border border-gray-300 rounded-lg shadow'>
            <tr>
                <th class=' px-1 py-1'>Adres IP</th>
                <th class='whitespace-nowrap px-1 py-1'>Nazwa domeny</th>
                <th class=' px-1 py-1'>DMARC</th>
                <th class=' px-1 py-1'>DKIM</th>
                <th class=' px-1 py-1'>SPF</th>
                <th class=' px-1 py-1'>Ilosc</th>
            </tr>`;
    rekordyPoAgregacji.forEach(rekord =>{   
        if(rekord.liczbaWyslanychWiadomosci == 0){
            return;
        }
        tabelkaGlowna +=`
        <tr>
            <td class=' px-1 py-1'>${rekord.adresIP}</td>
            <td class=' px-1 py-1'>${rekord.nazwaDomeny}</td>
            <td class=' px-1 py-1'>${rekord.wynikDMARC}</td>
            <td>${rekord.dkim}</td><td>${rekord.spf}</td>
            <td>${rekord.liczbaWyslanychWiadomosci}</td>
        </tr>`;
    });
    tabelkaGlowna +="</table>";
    document.getElementById("Tabelka1").innerHTML = tabelkaGlowna;
    //document.getElementById("Tabelka1").innerHTML += "<br/>";
////////////////////////////////////////////////////////////////////////////////////////////////////////
////////Adresy poprawne i nie poprawne
    document.getElementById("MaleTabelki").innerHTML = "";
    let tabelkaZgodnosci1 = "<table id='tab1'><tr><th>Adresy IP zgodne z DMARC</th></tr>";
    let tabelkaZgodnosci2 = "<table><tr><th>Adresy IP niezgodne z DMARC</th></tr>";
    let tabelkaZgodnosci3 = "<table><tr><th>Nazwy domen niezgodne z DMARC</th></tr>";
    rekordyPoAgregacji.forEach(rekord =>{
        if(rekord.wynikDMARC === "none"){
            tabelkaZgodnosci1 +=`<tr><td class="text-green-600">${rekord.adresIP}</td></tr>`;
        }
        else if(rekord.wynikDMARC === "quarantine"){
            tabelkaZgodnosci2 +=`<tr><td class="text-red-600">${rekord.adresIP}</td></tr>`;
            tabelkaZgodnosci3 +=`<tr><td class="text-red-600">${rekord.nazwaDomeny}</td></tr>`;
        }
    });
    tabelkaZgodnosci1 +="</table>";
    tabelkaZgodnosci2 +="</table>";
    tabelkaZgodnosci3 +="</table>";
    let maleTabelkiMiejsce = document.getElementById("MaleTabelki");
    if(rekordyPoAgregacji.some(wierszyk => wierszyk.wynikDMARC === "none")){
        maleTabelkiMiejsce.innerHTML += tabelkaZgodnosci1;
    }
    if(rekordyPoAgregacji.some(wierszyk => wierszyk.wynikDMARC === "quarantine")){
        maleTabelkiMiejsce.innerHTML += tabelkaZgodnosci2;
        maleTabelkiMiejsce.innerHTML += tabelkaZgodnosci3;
    }
///////////Lista raportów
    const listaRaportow = document.getElementById("ListaRaportow");
    listaRaportow.innerHTML = "<b>Lista dostarczonych raportów : <b/><br/>";
    daneRaportow.forEach(raport => { 
        const a = document.createElement("a");
        a.href = "#";
        a.textContent = raport.nazwaPliku;
        a.classList.add("text-green-600","hover:text-red-600", 'underline');
        a.addEventListener("click", function(uruchom){
            uruchom.preventDefault();
            WyswietlanieTekstowe([raport]);

            let sekcjaSzczegolow = document.getElementById('sekcjaSzczegolow');
            const div = document.createElement('div');
            div.id="ToMaZniknac";
            const guzikReset = document.createElement("button");
            guzikReset.textContent = "UkryjDane";
            guzikReset.id="resetuj";
            guzikReset.classList.add("bg-white", "border", "hover:bg-gray-300", "transition","rounded","px-2");
            guzikReset.onclick = function(){
                sekcjaSzczegolow.innerHTML = "";
            }
            const liscik2 = document.createTextNode("Ukryj szczegółowe dane raportu -> ");
            div.appendChild(liscik2);
            div.appendChild(guzikReset);
           // sekcjaSzczegolow.appendChild(liscik2);
            sekcjaSzczegolow.appendChild(div);
        });
        listaRaportow.appendChild(a);
        listaRaportow.appendChild(document.createElement("br"));
    });
    const guzik = document.createElement("button");
    guzik.textContent = "Kliknij";
    guzik.classList.add("bg-white", "border", "hover:bg-gray-300", "transition","rounded","px-2");
    guzik.onclick = function(){
        WyswietlanieTekstowe(daneRaportow);
        listaRaportow.removeChild(liscik);
        listaRaportow.removeChild(guzik);
        const guzikReset = document.createElement("button");
        guzikReset.textContent = "UkryjDane";
        guzikReset.classList.add("bg-white", "border", "hover:bg-gray-300", "transition","rounded","px-2");
        guzikReset.onclick = function(){
            document.getElementById("sekcjaSzczegolow").innerHTML = "";
            listaRaportow.removeChild(liscik2);
            listaRaportow.removeChild(guzikReset);
            listaRaportow.appendChild(liscik);
            listaRaportow.appendChild(guzik);
        }
        const liscik2 = document.createTextNode("Wyczyść dane raportow -> ");
        listaRaportow.appendChild(liscik2);
        listaRaportow.appendChild(guzikReset);
    };
    const liscik = document.createTextNode("Wyświetl dane wszystkich raportów? -> ");
    listaRaportow.appendChild(liscik);
    listaRaportow.appendChild(guzik);

///////////////////////////////////////////dostosowywanie rozmiaru wykresow

    window.addEventListener('resize', () => {
        wykresDNI.resize();
        wykresDomeny.resize();
        wykresWynikDMARC.resize();
        wykresDKIM.resize();
        wykresSPF.resize();
    });
}
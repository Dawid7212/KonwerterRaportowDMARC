
import { magazyn } from "./magazyn.js";

export function Parsowanie(zawartoscPliku, nazwaPliku, numerRaportu){
    const poleTestowe = document.getElementById("poleTestowe");
    const parser = new DOMParser();
    const postacZTagami = parser.parseFromString(zawartoscPliku, "application/xml");
    const begin = postacZTagami.getElementsByTagName('begin')[0]?.textContent || "";
    const end = postacZTagami.getElementsByTagName('end')[0]?.textContent || "";
    if (begin,end === ""){
        return;
    }
    const dataPoczatek2 = parseInt(begin) * 1000;
    const dataKoniec2 = parseInt(end) * 1000;    
    const dataPoczatek = new Date (parseInt(begin) * 1000).toLocaleString();
    const dataKoniec = new Date (parseInt(end) * 1000).toLocaleString();
    
    const politykaDMARC = postacZTagami.getElementsByTagName('policy_published')[0];
    const nazwaDomeny = politykaDMARC?.getElementsByTagName('domain')[0]?.textContent || "";
    const adkim = politykaDMARC?.getElementsByTagName('adkim')[0]?.textContent || "";
    const aspf = politykaDMARC?.getElementsByTagName('aspf')[0]?.textContent || "";
    const politykaDomenyG = politykaDMARC?.getElementsByTagName('p')[0]?.textContent || "";
    const politykaDomenyS = politykaDMARC?.getElementsByTagName('sp')[0]?.textContent || "";
    const procent = politykaDMARC?.getElementsByTagName('pct')[0]?.textContent || "";
    const np = politykaDMARC?.getElementsByTagName('np')[0]?.textContent || "";
    const records = postacZTagami.getElementsByTagName('record');
    const liczbaRekodrow = records.length;

    magazyn.daneRaportow.push({numerRaportu, dataPoczatek, dataKoniec, dataPoczatek2, dataKoniec2, 
        nazwaDomeny, adkim, aspf, politykaDomenyG, politykaDomenyS, procent, np, nazwaPliku, liczbaRekodrow});

    for (let i = 0; i< records.length; i ++){
        const record = records[i];
        const adresIP = record.getElementsByTagName('source_ip')[0]?.textContent || "";
        const nazwaDomeny = record.getElementsByTagName('header_from')[0]?.textContent || "";
        const liczbaWyslanychWiadomosci = record.getElementsByTagName('count')[0]?.textContent || "";
        const policy_evaluated = record.getElementsByTagName('policy_evaluated')[0];
        const spf = policy_evaluated?.getElementsByTagName('spf')[0]?.textContent || "";
        const dkim = policy_evaluated?.getElementsByTagName('dkim')[0]?.textContent || "";
        const wynikDMARC = policy_evaluated?.getElementsByTagName('disposition')[0]?.textContent || "";
        magazyn.daneRekordow.push({numerRaportu, i, adresIP, liczbaWyslanychWiadomosci, spf, dkim, wynikDMARC, nazwaDomeny});         
    }                    
}

export function AgregacjaRaportowPolityka(){
    const raportyZagregowane ={};
    magazyn.daneRaportow.forEach(raport =>{
        const klucz = [raport.nazwaDomeny, raport.adkim, raport.aspf, raport.politykaDomenyG, raport.politykaDomenyS, raport.procent, (raport.np || "")].join("|")
        if(!raportyZagregowane[klucz]){
            raportyZagregowane[klucz] = {...raport, ilosc:1};
        }
        else{
            raportyZagregowane[klucz].ilosc +=1;
        }
    });
    const tablicaWynik = Object.values(raportyZagregowane);
    return tablicaWynik;
}

export function AgregacjaRekordow(){
    const rekordyZagregowane ={};
    magazyn.daneRekordow.forEach(rekord =>{
        const klucz = [rekord.adresIP, rekord.nazwaDomeny, rekord.wynikDMARC, rekord.dkim, rekord.spf].join("|")
        if(!rekordyZagregowane[klucz]){
            rekordyZagregowane[klucz] = {...rekord};
        }
        else{
            rekordyZagregowane[klucz].liczbaWyslanychWiadomosci = Number(rekordyZagregowane[klucz].liczbaWyslanychWiadomosci) + Number(rekord.liczbaWyslanychWiadomosci);
        }
    });
    const tablicaWynik = Object.values(rekordyZagregowane);
    return tablicaWynik;
}
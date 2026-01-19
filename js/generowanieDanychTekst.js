import { magazyn } from "./magazyn.js";
let daneRekordow =magazyn.daneRekordow;
export function WyswietlanieTekstowe(daneRaporty){
    const poleTestowe = document.getElementById('sekcjaSzczegolow');
    poleTestowe.innerHTML = "";
    poleTestowe.innerHTML += "<hr><br/><p class='font-bold text-center'>Dane szczegółowe</p>";
    poleTestowe.innerHTML += "<p>Liczba dostarczonych raportów: " + daneRaporty.length + "</p>";


    for(let i = 0;i<daneRaporty.length; i++){
        let daneRaport = daneRaporty[i];
        poleTestowe.innerHTML += "<br/><p class='font-bold'>Nazwa: "+ daneRaport.nazwaPliku +"</p>";
        poleTestowe.innerHTML += "<p>NumerRaportu: "+ daneRaport.numerRaportu +"</p>";
        poleTestowe.innerHTML += "<p>Liczba rekordów raportu: " + daneRaport.liczbaRekodrow+"</p>";
        poleTestowe.innerHTML += "<p>Data rozpoczęcia raportu : "+daneRaport.dataPoczatek+"</p>";
        poleTestowe.innerHTML += "<p>Data zakończenia raportu : "+daneRaport.dataKoniec+"</p><br/>";

        poleTestowe.innerHTML += "<p class='font-bold'>Polityka DMARC:</p>";
        poleTestowe.innerHTML += "<p>Nazwa domeny: "+ daneRaport.nazwaDomeny+"</p>";
        poleTestowe.innerHTML += "<p>Tryb dopasowania dkim: "+ daneRaport.adkim+"</p>";
        poleTestowe.innerHTML += "<p>Tryb dopasowania spf: "+ daneRaport.aspf+"</p>";
        poleTestowe.innerHTML += "<p>Polityka głównej domeny: "+daneRaport.politykaDomenyG +"</p>";
        poleTestowe.innerHTML += "<p>Polityka subdomeny: "+ daneRaport.politykaDomenyS+"</p>";
        poleTestowe.innerHTML += "<p>Procent wiadomości objętych polityką: "+ daneRaport.procent+"</p>";
        poleTestowe.innerHTML += "<p>Polityka nieistniejących domen: "+ daneRaport.np +"</p><br/>";

        let nrWyswietlonegoRekordu = 0;
        for(let record = 0; record< daneRekordow.length; record ++){
            const rekord = daneRekordow[record];
            if(daneRaport.numerRaportu == rekord.numerRaportu){      
                poleTestowe.innerHTML += "<p>Dane rekordu nr: "+nrWyswietlonegoRekordu+"<p/>";
                poleTestowe.innerHTML += "<p>Adres z którego nadawano: "+rekord.adresIP+"<p/>";
                poleTestowe.innerHTML += "<p>Nazwa domeny z której nadawano: "+rekord.nazwaDomeny+"<p/>";
                poleTestowe.innerHTML += "<p>Liczba wysłanych wiadomości: "+rekord.liczbaWyslanychWiadomosci+"<p/>";
                poleTestowe.innerHTML += "<p>Wynik autoryzacji spf: "+rekord.spf+"<p/>";
                poleTestowe.innerHTML += "<p>Wynik autoryzacji dkim: "+rekord.dkim+"<p/>";
                poleTestowe.innerHTML += "<p class='font-bold'>Wynik DMARC: "+rekord.wynikDMARC+"</p><br/>";
                nrWyswietlonegoRekordu++;
            } else{
                continue;
            }
            
        }
        poleTestowe.innerHTML += "<hr/>";
    }
}
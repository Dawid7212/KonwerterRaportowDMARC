import { magazyn } from "./magazyn.js";
import { GenerowanieRaportuGraficznego } from "./generowanieRaportu.js";
import { ZalogowanyObsługaMenu } from "./obsługaNawigacji.js";

export function rejestracja(){
    const formularzRejestacji = document.getElementById("formRejestracji");
    const oknoRejestacji = document.getElementById("oknoRejestracji");
    console.log("Udało się");
    formularzRejestacji.addEventListener("submit", async (event) => {
    event.preventDefault();
    const daneRejestracji = new FormData(formularzRejestacji);
    const data = Object.fromEntries(daneRejestracji.entries());
    console.log(data);
    const x = walidacjaRejestracji(data);
    if(x){
        try {
        const response = await fetch("https://adee980c-c13c-40d3-800b-f7528e8584b9.mock.pstmn.io/register", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        });
        const result = await response.json();

        if (result.success) {
            alert("Rejestracja przebiegła pomyślnie. Na podany adres e-mail wysłaliśmy wiadomość z linkiem potwierdzającym. Kliknij ten link, aby potwierdzić rejestrację.");
            oknoRejestacji.close();
            formularzRejestacji.reset();
            //nowaSesja(result.user.username, result.token);
        } else {
            alert("Błąd: " + result.message);
        }
    }catch (error) {
        console.error("Pełny błąd:", error); 
        alert("Błąd połączenia: " + error.message);
    }
    }
});
}

export function logowanie(){
    const formularzLogowania = document.getElementById("formLogowania");
    console.log("Udało się zalogowac");
    formularzLogowania.addEventListener("submit", async (event) => {
    event.preventDefault();
    const daneLogowania = new FormData(formularzLogowania);
    const data2 = Object.fromEntries(daneLogowania.entries());
    const x = walidacjaLogowanie(data2);
    if (x){
        try {
        const response = await fetch("https://adee980c-c13c-40d3-800b-f7528e8584b9.mock.pstmn.io/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data2)
        });

        const result = await response.json();

        if (result.success) {
            alert("Proces logowania przebiegł pomyślnie. Witamy " + result.user.username+"!");
            nowaSesja(result.user.username, result.token);
        } else {
            alert("Błąd: " + result.message);
        }
        } catch (error) {
                alert("Wystąpił błąd połączenia.");
        }             
    }
});
}


/////////////////////////////////////////////////////////////obsluga historii generowanych raportow

export async function UruchomHistoriaModal(){
    try {
    const response = await fetch("https://adee980c-c13c-40d3-800b-f7528e8584b9.mock.pstmn.io/reports", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
        }
    });
    const result = await response.json();

    if (result.success) {
        generujZawartoscOknaHistorii(result);
    } else {
        alert("Błąd: " + result.message);
    }

    } catch (error) {
        console.error("Pełny błąd:", error); 
        alert("Błąd połączenia: " + error.message);
    }
}



function generujZawartoscOknaHistorii(dane){
    const oknoHistorii = document.getElementById("oknoHistorii");
    const miejsceRaportow = document.getElementById("listaRaportowHistoria");
    miejsceRaportow.innerHTML = "";
    oknoHistorii.showModal();
    dane.reports.forEach(raport => {
        const dataWygenerowania = new Date(raport.createDate).toLocaleString("pl-PL");
        const a = document.createElement("a");
        a.href = "#";
        a.textContent = raport.name+" \u00A0 - \u00A0 "+dataWygenerowania;
        a.classList.add("text-orange-500", "hover:underline", "hover:text-red-600");
        a.addEventListener("click", ()=>{
            obsługaKliknieciaRaportu();
            oknoHistorii.close();
        });
        miejsceRaportow.appendChild(a);
        miejsceRaportow.appendChild(document.createElement("br"));
    });
}


async function obsługaKliknieciaRaportu(){
    try {
        const response = await fetch("https://adee980c-c13c-40d3-800b-f7528e8584b9.mock.pstmn.io/reports/r001", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("token")
    }
    });
    const result = await response.json();

    if (result.id) {
        magazyn.daneRaportow.length = 0;
        magazyn.daneRekordow.length = 0;
        magazyn.daneRaportow.push(result.raport);
        result.rekordy.forEach(rekord =>{
            magazyn.daneRekordow.push(rekord);
        });
        GenerowanieRaportuGraficznego();
    } else {
        alert("Błąd: " + result.message);
    }

    } catch (error) {
        console.error("Pełny błąd:", error); 
        alert("Błąd połączenia: " + error.message);
    }    
}

///////////////////////////////////////////////////////////obsługa sesji

window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const nazwaU = localStorage.getItem('user');

    if (token) {
    ZalogowanyObsługaMenu(nazwaU); // obsługa menu w celu uniknięcia chwilowego stanu menu dla wylogowanego Usera, w przypadku gdy jest zalogowany
    sesja(token, nazwaU);
    }   
});

async function sesja(token, uz) {
  const res = await fetch('https://adee980c-c13c-40d3-800b-f7528e8584b9.mock.pstmn.io/session/valid', {
    method: 'GET',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': 'Bearer' + token 
    }
  });

  const odpowiedz = await res.json();

  if (odpowiedz.sessionValid) {
    ZalogowanyObsługaMenu(uz);
  } else {
    alert(odpowiedz.message);
    Wyloguj();
  }
}

function nowaSesja(nazwaU, token){
    localStorage.setItem("token", token);
    localStorage.setItem("user", nazwaU);
    window.location.reload();
}
export function Wyloguj(){
    localStorage.removeItem('token');
    window.location.reload();
}

////////////////////////////////////////////////////////////////////////////////////wysyłanie danych z raportow na serwer
export async function przekazDaneNaSerwer(){
    const token = localStorage.getItem('token');
    if(token){
        try {
            const response = await fetch("https://adee980c-c13c-40d3-800b-f7528e8584b9.mock.pstmn.io/collectData", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify(magazyn)
            });
            const result = await response.json();

            if (result.success) {
                console.log( result.message);
            } else {
                alert("Błąd: " + result.message);
            }
        }catch (error) {
            console.error("Pełny błąd:", error); 
            alert("Błąd połączenia: " + error.message);
        }
    }
}
//////////////////////////////////////////////////////////////////walidacja wprowadzanych danych
function walidacjaRejestracji(dane){
    const nazwaUzytkownika = dane.username.trim();
    const haslo = dane.password;
    const hasloPotwierdzone = dane.password2;
    let wynik = true;
    if (nazwaUzytkownika.length < 6) {
        alert("Nazwa użytkownika musi mieć co najmniej 6 znaków długości.");
        wynik = false;
    }
    if (haslo.length < 8) {
        alert("Hasło musi mieć co najmniej 8 znaków długości.");
        wynik = false;
    }
    const wzorHaslo = /^(?=.*[A-Z])(?=.*\d)(?=.*[a-z]).+$/;
    if (!wzorHaslo.test(haslo)) {
        alert("Hasło musi zawierać przynajmniej jedną małą literę, jedną dużą literę i cyfrę.");
        wynik = false;
    }
    if (haslo !== hasloPotwierdzone) {
        alert("Hasła nie są takie same.");
        wynik = false;
    }
    return wynik;
}

function walidacjaLogowanie(dane2){
    const nazwaUzytkownika = dane2.username.trim();
    const haslo = dane2.passwordLOG;
    let wynik = true;
    if (nazwaUzytkownika.length < 6) {
        alert("Nazwa użytkownika musi mieć co najmniej 6 znaków długości.");
        wynik = false;
    }
    if (haslo.length < 8) {
        alert("Hasło musi mieć co najmniej 8 znaków długości.");
        wynik = false;
    }
    return wynik;
}
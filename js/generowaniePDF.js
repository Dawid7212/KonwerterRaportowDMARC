import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import { Base64, nazwaCzcionki, nazwaCzcionki2, Base64Bold} from "./czcionkaRoboto.js";

export async function ZapisDoPDF(){
  const sekcjaWydruku1 = document.getElementById("sekcjaWydruku1");//dla dom-to-image
  const sekcjaWydruku2 = document.getElementById("sekcjaSzczegolow");
  const sekcjaPolityki = document.getElementById("ZastosowanaPolityka");
  const doUkrycia = document.getElementById("ToMaZniknac");
  const klasySekcjaPolityki = sekcjaPolityki.className;
  const klasySekcjaWykduku2 = sekcjaWydruku2.className;

  const raportWydrukowany = document.getElementById('stronaRaportu');
  const klasyStronaRaportu = raportWydrukowany.className;

  const wykresySlupkowe = document.getElementById('WykresySlupkowe');
  const klasyWykresowS = wykresySlupkowe.className;
  const wykresyKolowe = document.getElementById('WykresyKolowe');
  const klasyWykresowK = wykresyKolowe.className;

  const tabeleNr1 = document.getElementById('tab1');
  const klasyTabeleNr1 = tabeleNr1.className;
  const tabeleNr2 = document.getElementById('tab2');
  const klasyTabeleNr2 = tabeleNr2.className;
  
  const tabelka1 = document.getElementById('Tabelka1');
  const klasyTabelka1 = tabelka1.className;
  const tabelka2 = document.getElementById('MaleTabelki');
  const klasyTabelka2 = tabelka2.className;

  animacjaGenerowaniaPDF();

  document.getElementById("ListaRaportow").classList.add("hidden");
  document.body.removeAttribute('data-theme');
  raportWydrukowany.removeAttribute('data-theme');
  raportWydrukowany.classList.remove('lg:w-[85%]', 'xl:w-[70%]','mx-auto', 'text-xs', 'sm:text-sm', 'md:text-base');
  raportWydrukowany.classList.add('w-[1000px]');
  sekcjaWydruku2.classList.add('text-sm');
  sekcjaPolityki.classList.add('text-sm');
  wykresyKolowe.classList.remove("grid-cols-1", "sm:grid-cols-2", "md:grid-cols-3");
  wykresyKolowe.classList.add("grid-cols-3");
  wykresySlupkowe.classList.remove("grid-cols-1", "md:grid-cols-2");
  wykresySlupkowe.classList.add("grid-cols-2");
  tabeleNr1.classList.remove('flex-col');
  tabeleNr1.classList.add('flex-row');
  tabelka1.classList.remove('overflow-auto');
  tabelka1.classList.add('w-58/100','h-auto');
  tabelka2.classList.add('w-42/100');
  if(doUkrycia){
    doUkrycia.classList.add('hidden');
  }


  toPng(sekcjaWydruku1)
  .then(async (dataUrl) => {
    const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
    });
    
    pdf.addFileToVFS(nazwaCzcionki, Base64);   
    pdf.addFont(nazwaCzcionki, 'Roboto', 'normal');
    pdf.setFont('Roboto');
    pdf.addFileToVFS(nazwaCzcionki2, Base64Bold);
    pdf.addFont(nazwaCzcionki2, 'Roboto', 'bold');
    pdf.setFont("Roboto", "bold");

    const pdfSzerokosc = pdf.internal.pageSize.getWidth();
    const pdfWysokosc = pdf.internal.pageSize.getHeight();
    const marginesPionowy = 10; 
    const marginesPoziomy = 10; 

    const zdjRaportu = new Image();
    zdjRaportu.src = dataUrl;
    zdjRaportu.onload = async function () {
      const szerokoscZdjecia = pdfSzerokosc;
      var wysokoscZdjecia = (this.height*szerokoscZdjecia)/this.width;  //this to wskazanie na obiekt new Image() czyli na zdjRaportu
      pdf.addImage(dataUrl, 'PNG', 5, 5, szerokoscZdjecia-marginesPoziomy,wysokoscZdjecia-marginesPionowy);

      const wys = sekcjaPolityki.getBoundingClientRect();

      await pdf.html(sekcjaPolityki,{x:8,y:wysokoscZdjecia-5,  width: 200, windowWidth: 800, margin: [0, 0, 10, 0], autoPaging: 'text'});
      await pdf.html(sekcjaWydruku2,{x:5,y:(wysokoscZdjecia+ wys.height* 0.2645)-10,  width: 200, windowWidth: 800, margin: [10, 0, 10, 0], autoPaging: 'text'});
      pdf.save('raport.pdf');

      function KlasyWlacz(){
        document.body.setAttribute('data-theme', 'halloween');
        raportWydrukowany.setAttribute('data-theme', 'lemonade');
        raportWydrukowany.className = klasyStronaRaportu;
        wykresyKolowe.className = klasyWykresowK;
        wykresySlupkowe.className = klasyWykresowS;
        tabeleNr1.className = klasyTabeleNr1;
        tabeleNr2.className = klasyTabeleNr2;
        sekcjaPolityki.className = klasySekcjaPolityki;
        tabelka1.className = klasyTabelka1;
        tabelka2.className = klasyTabelka2;
        sekcjaWydruku2.className = klasySekcjaWykduku2;
        if(doUkrycia){
          doUkrycia.classList.remove('hidden');
        }
        document.getElementById("ListaRaportow").classList.remove("hidden");
      }

      KlasyWlacz();

    };
  })
  .catch((error) => {
      console.error('Błąd generowania PDF:', error);
      KlasyWlacz();
  }); 
}

function animacjaGenerowaniaPDF(){
  const nakladkaRozmycie = document.getElementById('rozmycie');
  nakladkaRozmycie.classList.remove('hidden');
  const czasTrwania = 2000;
  setTimeout(() =>{
    nakladkaRozmycie.classList.add('hidden');
  },czasTrwania);
}

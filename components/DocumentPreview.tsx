import React from 'react';
import { DeclarationData } from '../types';

interface DocumentPreviewProps {
  data: DeclarationData;
  id: string; // DOM ID for capture
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ data, id }) => {
  return (
    <div className="bg-gray-200 p-4 md:p-8 overflow-auto border rounded-lg shadow-inner max-h-[800px]">
      <div id={id} className="flex flex-col items-center gap-8">
        
        {/* --- PAGE 1 --- */}
        <div 
          className="pdf-page bg-white text-black p-[30mm] shadow-lg print-content text-[12pt] leading-[1.5]"
          style={{ width: '210mm', height: '297mm', boxSizing: 'border-box', position: 'relative' }}
        >
          <div className="flex flex-col h-full justify-between">
            {/* Top Content Group */}
            <div>
              {/* Header */}
              <div className="text-center font-bold text-xl mb-12 uppercase tracking-wide pt-2">
                DEKLARÁCIA PARTNERSKEJ SPOLUPRÁCE
              </div>

              <div className="font-bold mb-8 text-lg">
                Číslo deklarácie<sup className="text-[0.6em]">1</sup>: {data.declarationNumber}
              </div>

              {/* Žiadateľ Section */}
              <div className="mb-8">
                <div className="font-bold mb-3 text-[12pt]">Žiadateľ</div>
                <table className="w-full">
                  <tbody>
                    <tr>
                      <td className="font-bold w-[160px] align-top pb-2">RCPU pre okres(y):</td>
                      <td className="align-top pb-2">Prievidza a Partizánske</td>
                    </tr>
                    <tr>
                      <td className="font-bold align-top pb-2">Zriaďovateľ RCPU:</td>
                      <td className="align-top pb-2">Súkromná spojená škola, M. Falešníka</td>
                    </tr>
                    <tr>
                      <td className="font-bold align-top pb-2">Adresa:</td>
                      <td className="align-top pb-2">M. Falešníka 6, Prievidza, 97101</td>
                    </tr>
                    <tr>
                      <td className="font-bold align-top pb-2">Zastúpený:</td>
                      <td className="align-top pb-2">PaedDr. Gabriela Bálintová</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mb-8 font-bold">a</div>

              {/* Partner Section */}
              <div className="mb-10">
                <div className="font-bold mb-3 text-[12pt]">Partner</div>
                <table className="w-full">
                  <tbody>
                    <tr>
                      <td className="font-bold w-[160px] align-top pb-2">Názov:</td>
                      <td className="align-top pb-2 font-bold">{data.partner.name}</td>
                    </tr>
                    <tr>
                      <td className="font-bold align-top pb-2">Adresa:</td>
                      <td className="align-top pb-2">{data.partner.address}</td>
                    </tr>
                    <tr>
                      <td className="font-bold align-top pb-2">Zastúpený:</td>
                      <td className="align-top pb-2">{data.partner.representative}</td>
                    </tr>
                    <tr>
                      <td className="font-bold align-top pb-2">Typ partnera<sup className="text-[0.6em]">2</sup>:</td>
                      <td className="align-top pb-2">{data.partnerType || 'Základná škola v regióne'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Intro Text */}
              <div className="mb-8 text-justify">
                vydávajú spoločnú deklaráciu o partnerskej spolupráci na obdobie<sup className="text-[0.6em]">3</sup>:<br />
                <span className="font-bold">od {data.validFrom} do {data.validTo}</span>
              </div>
            </div>

            {/* Bottom Content Group (Point 1) */}
            <div className="mb-4">
              <div className="font-bold mb-2">
                1. Partner sa bude na partnerstve podieľať formou (max. 500 znakov):
              </div>
              <div className="text-justify leading-relaxed">
                Partner (škola) počas doby udržateľnosti deklaruje dobrovoľnú snahu primerane svojim možnostiam udržiavať a rozvíjať spoluprácu: vytvárať podmienky pre zapájanie sa (čas, priestor, technika), priebežne motivovať pedagogických zamestnancov a žiakov, umožniť účasť zástupcov školy na aktivitách RCPU (aj jednotlivca), overovať a podľa potreby prenášať výstupy do praxe a poskytovať primeranú spätnú väzbu a podklady pre monitoring.
              </div>
            </div>
          </div>
        </div>

        {/* --- PAGE 2 --- */}
        <div 
          className="pdf-page bg-white text-black p-[30mm] shadow-lg print-content text-[12pt] leading-[1.5] flex flex-col justify-between"
          style={{ width: '210mm', height: '297mm', boxSizing: 'border-box', position: 'relative' }}
        >
          <div>
            {/* Point 2 */}
            <div className="mb-10 pt-4">
              <div className="font-bold mb-2">
                2. RCPU sa bude na partnerstve podieľať formou (max. 500 znakov):
              </div>
              <div className="text-justify leading-relaxed">
                „RCPU počas doby udržateľnosti vyjadruje dobrovoľnú snahu poskytovať partnerovi podporu a príležitosti na zapájanie sa: ponúkať odborné a metodické usmernenie, konzultácie a mentoring, realizovať a sprístupňovať podujatia (školenia, workshopy, sieťovania) aj pre jednotlivých pedagógov, zabezpečovať zdieľanie materiálov a príkladov dobrej praxe, prepájať školy a v primeranom rozsahu spolupracovať na monitoringu, vyhodnocovaní a šírení výsledkov.
              </div>
            </div>

            {/* Closing */}
            <div className="mb-16 text-justify">
              Táto deklarácia bude použitá ako príloha následnej monitorovacej správy v dobe udržateľnosti Projektu zo strany žiadateľa.
            </div>

            {/* Signatures */}
            <div className="mb-8">
              <div className="mb-12">V {data.signingPlace} {data.signingDate}</div>
              
              <div className="flex justify-between items-start gap-12">
                <div className="flex-1 text-center">
                  <div className="border-b border-black mb-4 h-8"></div>
                  <div className="font-bold text-[11pt] leading-tight break-words">{data.partner.representative || '...........................................'}</div>
                  {data.partner.representative && <div className="text-[10pt] mt-1 font-normal">riaditeľ</div>}
                </div>
                
                <div className="flex-1 text-center">
                   <div className="border-b border-black mb-4 h-8"></div>
                   <div className="font-bold text-[11pt] leading-tight">PaedDr. Gabriela Bálintová</div>
                   <div className="text-[10pt] mt-1 font-normal">riaditeľka</div>
                </div>
              </div>
            </div>
          </div>

          {/* Footnotes */}
          <div className="text-[9pt] text-gray-600 border-t border-gray-300 pt-4 mt-auto">
            <p className="mb-2 text-justify">
              <sup>1</sup> Uvedie sa číslo deklarácie partnerskej spolupráce, ktoré pozostáva z identifikátora príslušného RCPU podľa prílohy č. 2 tohto formulára, roka 2025, 2026, 2027, 2028 alebo 2029 podľa roku uzavretia partnerskej dohody a poradového čísla deklarácie uvedeného v dvojcifernom formáte (príklad: BA202601 – viď prílohu: Číslovanie deklarácií – návod)
            </p>
            <p className="mb-2">
              <sup>2</sup> Nehodiace sa prečiarknuť.
            </p>
            <p className="text-justify">
              <sup>3</sup> Doplniť konkrétnu dobu trvania spolupráce. Najskorší začiatok spolupráce: 1. 9. 2025, najneskoršie ukončenie spolupráce: 31. 8. 2030
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
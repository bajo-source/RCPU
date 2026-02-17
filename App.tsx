import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Download, Save, Settings, FolderKanban, CheckCircle } from 'lucide-react';
import { DeclarationData, DeclarationRecord, PartnerInfo } from './types';
import { DocumentPreview } from './components/DocumentPreview';
import { DeclarationHistory } from './components/DeclarationHistory';
import { RegistryManager } from './components/RegistryManager';
import { generatePdfFromElement } from './services/pdfService';

const STORAGE_KEY = 'rcpu_declarations_history';
const PREVIEW_ID = 'declaration-preview-content';

function App() {
  // Initialize history lazily from localStorage
  const [history, setHistory] = useState<DeclarationRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to parse history from local storage", e);
      return [];
    }
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRegistryOpen, setIsRegistryOpen] = useState(false);

  // Initial State
  const [formData, setFormData] = useState<DeclarationData>({
    id: uuidv4(),
    declarationNumber: 'PDPE – 2025 – 05',
    partner: {
      name: '',
      address: '',
      representative: ''
    },
    partnerType: 'Základná škola v regióne',
    createdDate: new Date().toISOString(),
    validFrom: '9.9.2025',
    validTo: '31.8.2030',
    signingDate: '9.9.2025',
    signingPlace: 'Prievidzi'
  });

  // Save history to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const handleInputChange = (field: keyof DeclarationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePartnerChange = (field: keyof PartnerInfo, value: string) => {
    setFormData(prev => ({
      ...prev,
      partner: {
        ...prev.partner,
        [field]: value
      }
    }));
  };

  const saveToHistory = () => {
    let currentId = formData.id;
    let shouldCreateNew = false;
    
    // Find if we are editing an existing record in history
    const existingIndex = history.findIndex(h => h.id === currentId);

    if (existingIndex >= 0) {
      // Logic: If the Declaration Number has changed, we treat this as a NEW declaration
      // even if the ID was the same (e.g., user overwrote the fields without clicking New)
      if (history[existingIndex].declarationNumber !== formData.declarationNumber) {
        shouldCreateNew = true;
        currentId = uuidv4(); // Generate a new ID for this record
        // Update the current form state to reflect the new ID so future saves update this new record
        setFormData(prev => ({ ...prev, id: currentId }));
      }
    }

    const record: DeclarationRecord = {
      ...formData,
      id: currentId,
      timestamp: Date.now()
    };

    let newHistory: DeclarationRecord[];

    if (existingIndex >= 0 && !shouldCreateNew) {
      // Update existing record
      newHistory = history.map(h => h.id === currentId ? record : h);
    } else {
      // Add new record to top
      newHistory = [record, ...history];
    }

    // ENFORCE LIMIT: Keep only last 200 records
    if (newHistory.length > 200) {
      newHistory = newHistory.slice(0, 200);
    }

    setHistory(newHistory);
  };

  const handleDownload = async () => {
    if (!formData.partner.name || !formData.partner.address || !formData.partner.representative) {
      alert("Prosím, vyplňte všetky údaje o partnerovi (Názov, Adresa, Zastúpený).");
      return;
    }

    setIsGenerating(true);
    // Wait for a brief moment to ensure React render cycle is complete if needed
    setTimeout(async () => {
        try {
            const filename = `Deklaracia_${formData.declarationNumber.replace(/\s/g, '_')}.pdf`;
            await generatePdfFromElement(PREVIEW_ID, filename);
            saveToHistory();
        } catch (error) {
            console.error(error);
            alert("Nastala chyba pri generovaní.");
        } finally {
            setIsGenerating(false);
        }
    }, 100);
  };

  const loadFromHistory = (record: DeclarationRecord) => {
    setFormData({
      id: record.id,
      declarationNumber: record.declarationNumber,
      partner: record.partner,
      partnerType: record.partnerType || 'Základná škola v regióne', // Fallback for old records
      createdDate: record.createdDate,
      validFrom: record.validFrom,
      validTo: record.validTo,
      signingDate: record.signingDate,
      signingPlace: record.signingPlace
    });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteFromHistory = (id: string) => {
    if (confirm("Naozaj chcete vymazať túto deklaráciu z histórie?")) {
      setHistory(history.filter(h => h.id !== id));
    }
  };

  const createNew = () => {
    // Generate next potential number based on last history item
    let nextNum = 'PDPE – 2025 – XX';
    if (history.length > 0) {
        const lastNum = history[0].declarationNumber;
        const parts = lastNum.split('–');
        if (parts.length === 3) {
            const lastSeq = parseInt(parts[2].trim());
            if (!isNaN(lastSeq)) {
                const nextSeq = String(lastSeq + 1).padStart(2, '0');
                nextNum = `${parts[0].trim()} – ${parts[1].trim()} – ${nextSeq}`;
            }
        }
    }

    setFormData({
      id: uuidv4(),
      declarationNumber: nextNum,
      partner: { name: '', address: '', representative: '' },
      partnerType: 'Základná škola v regióne',
      createdDate: new Date().toISOString(),
      validFrom: '9.9.2025',
      validTo: '31.8.2030',
      signingDate: '9.9.2025',
      signingPlace: 'Prievidzi'
    });
  };

  return (
    <div className="min-h-screen pb-12">
      <header className="bg-blue-800 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-xl md:text-2xl font-bold">
            RCPU Generátor Deklarácií
          </h1>
          <div className="flex gap-3">
             <button 
              onClick={() => setIsRegistryOpen(true)}
              className="flex items-center bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors border border-blue-500"
            >
              <FolderKanban className="w-4 h-4 mr-2" />
              Register deklarácií
            </button>
            <button 
              onClick={createNew}
              className="bg-white text-blue-800 hover:bg-gray-100 px-4 py-2 rounded text-sm font-medium transition-colors font-bold"
            >
              Nová deklarácia
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 border-b pb-2">
                Údaje deklarácie
              </h2>
              
              <div className="space-y-4">
                {/* Declaration Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Číslo deklarácie
                  </label>
                  <input
                    type="text"
                    value={formData.declarationNumber}
                    onChange={(e) => handleInputChange('declarationNumber', e.target.value)}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                    placeholder="napr. PDPE – 2025 – 05"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Formát: Kód – Rok – Poradie
                  </p>
                </div>

                {/* Partner Info */}
                <div className="bg-gray-50 p-4 rounded-md border border-gray-200 space-y-3">
                  <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wide">
                    Partner (Škola)
                  </h3>
                  
                  <div>
                    <label className="block text-xs font-medium text-gray-700">Názov školy</label>
                    <input
                      type="text"
                      value={formData.partner.name}
                      onChange={(e) => handlePartnerChange('name', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 sm:text-sm"
                      placeholder="Základná škola..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700">Adresa</label>
                    <input
                      type="text"
                      value={formData.partner.address}
                      onChange={(e) => handlePartnerChange('address', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 sm:text-sm"
                      placeholder="Ulica, Mesto, PSČ"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700">Zastúpený (Meno a Funkcia)</label>
                    <input
                      type="text"
                      value={formData.partner.representative}
                      onChange={(e) => handlePartnerChange('representative', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 sm:text-sm"
                      placeholder="napr. Mgr. Ján Novák, riaditeľ"
                    />
                  </div>
                </div>

                {/* Advanced Settings Toggle */}
                <div>
                   <button 
                     onClick={() => setShowAdvanced(!showAdvanced)}
                     className="flex items-center text-sm text-gray-600 hover:text-gray-900"
                   >
                     <Settings className="w-4 h-4 mr-1" />
                     {showAdvanced ? 'Skryť pokročilé nastavenia' : 'Zobraziť pokročilé nastavenia'}
                   </button>
                </div>

                {/* Advanced Fields */}
                {showAdvanced && (
                  <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200 space-y-3 animate-fade-in">
                    <h3 className="text-sm font-medium text-yellow-800">Dátumy a Miesto</h3>
                    
                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <label className="block text-xs font-medium text-gray-700">Platnosť od</label>
                            <input
                            type="text"
                            value={formData.validFrom}
                            onChange={(e) => handleInputChange('validFrom', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 text-xs"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-700">Platnosť do</label>
                            <input
                            type="text"
                            value={formData.validTo}
                            onChange={(e) => handleInputChange('validTo', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 text-xs"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <label className="block text-xs font-medium text-gray-700">Miesto podpisu</label>
                            <input
                            type="text"
                            value={formData.signingPlace}
                            onChange={(e) => handleInputChange('signingPlace', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 text-xs"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-700">Dátum podpisu</label>
                            <input
                            type="text"
                            value={formData.signingDate}
                            onChange={(e) => handleInputChange('signingDate', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 text-xs"
                            />
                        </div>
                    </div>

                    <div className="pt-2 border-t border-yellow-200">
                        <label className="block text-xs font-medium text-gray-700">Typ partnera</label>
                        <input
                            type="text"
                            value={formData.partnerType}
                            onChange={(e) => handleInputChange('partnerType', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 text-xs"
                            placeholder="Základná škola v regióne"
                        />
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-8">
                <button
                  onClick={handleDownload}
                  disabled={isGenerating}
                  className="w-full flex justify-center items-center px-6 py-4 border border-transparent rounded-lg shadow-md text-base font-bold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.01]"
                >
                  {isGenerating ? (
                    'Spracovávam...'
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Uložiť do registra a Stiahnuť PDF
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-gray-500 mt-2">
                    Dokument sa automaticky uloží do registra a stiahne do vášho zariadenia.
                </p>
              </div>
            </div>

            {/* History Table (Mobile/Tablet moved below form) */}
            <DeclarationHistory 
                history={history} 
                onLoad={loadFromHistory} 
                onDelete={deleteFromHistory} 
            />
          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-8">
            <div className="sticky top-6">
                <div className="mb-2 flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-900">Náhľad dokumentu</h2>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        Živý náhľad
                    </span>
                </div>
                <DocumentPreview data={formData} id={PREVIEW_ID} />
            </div>
          </div>

        </div>
      </main>

      {/* Admin Registry Modal */}
      <RegistryManager 
        isOpen={isRegistryOpen}
        onClose={() => setIsRegistryOpen(false)}
        history={history}
        onUpdate={setHistory}
      />
    </div>
  );
}

export default App;
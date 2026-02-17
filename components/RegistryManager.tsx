import React, { useState } from 'react';
import { DeclarationRecord } from '../types';
import { X, Edit2, Trash2, Check, XCircle, Search } from 'lucide-react';

interface RegistryManagerProps {
  isOpen: boolean;
  onClose: () => void;
  history: DeclarationRecord[];
  onUpdate: (updatedHistory: DeclarationRecord[]) => void;
}

export const RegistryManager: React.FC<RegistryManagerProps> = ({ isOpen, onClose, history, onUpdate }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<DeclarationRecord>>({});
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredHistory = history.filter(record => 
    record.declarationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.partner.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startEdit = (record: DeclarationRecord) => {
    setEditingId(record.id);
    // Deep copy to avoid reference issues
    setEditForm(JSON.parse(JSON.stringify(record)));
  };

  const handleValidation = (): boolean => {
    if (!editForm.declarationNumber || !editForm.partner?.name) return false;
    return true;
  };

  const saveEdit = () => {
    if (!editingId || !editForm || !handleValidation()) return;
    
    const updatedHistory = history.map(item => 
      item.id === editingId ? { ...item, ...editForm } as DeclarationRecord : item
    );
    
    onUpdate(updatedHistory);
    setEditingId(null);
    setEditForm({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const deleteItem = (id: string) => {
    if (window.confirm('Naozaj chcete vymazať tento záznam z registra? Táto akcia je nevratná.')) {
        const updatedHistory = history.filter(item => item.id !== id);
        onUpdate(updatedHistory);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center shrink-0">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Register vydaných deklarácií
          </h2>
          <button onClick={onClose} className="hover:bg-gray-700 p-2 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="p-4 border-b bg-gray-50 flex gap-4 items-center shrink-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Hľadať podľa čísla alebo partnera..." 
              className="pl-10 w-full border-gray-300 rounded-md shadow-sm p-2 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="text-sm text-gray-500 ml-auto whitespace-nowrap">
            Spolu záznamov: <strong>{history.length}</strong>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-auto flex-1 p-0">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-48">Číslo deklarácie</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Partner</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40">Adresa</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">Dátum</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-32">Akcie</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredHistory.map((record) => {
                const isEditing = editingId === record.id;
                
                return (
                  <tr key={record.id} className={isEditing ? "bg-blue-50" : "hover:bg-gray-50"}>
                    {isEditing ? (
                      // Edit Mode
                      <>
                        <td className="px-6 py-4 align-top">
                          <input 
                            type="text" 
                            className="w-full border-gray-300 rounded p-1 text-sm border focus:ring-2 focus:ring-blue-500"
                            value={editForm.declarationNumber || ''}
                            onChange={(e) => setEditForm({...editForm, declarationNumber: e.target.value})}
                          />
                        </td>
                        <td className="px-6 py-4 align-top">
                           <div className="space-y-2">
                             <input 
                              type="text" 
                              className="w-full border-gray-300 rounded p-1 text-sm border focus:ring-2 focus:ring-blue-500 font-medium"
                              placeholder="Názov"
                              value={editForm.partner?.name || ''}
                              onChange={(e) => setEditForm({
                                  ...editForm, 
                                  partner: { ...editForm.partner!, name: e.target.value }
                              })}
                            />
                            <input 
                              type="text" 
                              className="w-full border-gray-300 rounded p-1 text-xs border focus:ring-2 focus:ring-blue-500 text-gray-600"
                              placeholder="Zástupca"
                              value={editForm.partner?.representative || ''}
                              onChange={(e) => setEditForm({
                                  ...editForm, 
                                  partner: { ...editForm.partner!, representative: e.target.value }
                              })}
                            />
                            <input 
                              type="text" 
                              className="w-full border-gray-300 rounded p-1 text-xs border focus:ring-2 focus:ring-blue-500 text-gray-600"
                              placeholder="Typ partnera"
                              value={editForm.partnerType || ''}
                              onChange={(e) => setEditForm({
                                  ...editForm, 
                                  partnerType: e.target.value
                              })}
                            />
                           </div>
                        </td>
                        <td className="px-6 py-4 align-top">
                          <textarea 
                            className="w-full border-gray-300 rounded p-1 text-sm border focus:ring-2 focus:ring-blue-500"
                            rows={2}
                            value={editForm.partner?.address || ''}
                            onChange={(e) => setEditForm({
                                ...editForm, 
                                partner: { ...editForm.partner!, address: e.target.value }
                            })}
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 align-top pt-5">
                          {new Date(record.createdDate).toLocaleDateString('sk-SK')}
                        </td>
                        <td className="px-6 py-4 text-right space-x-2 align-top pt-5">
                          <button onClick={saveEdit} className="text-green-600 hover:text-green-800 bg-green-50 p-1 rounded" title="Uložiť">
                            <Check className="w-5 h-5" />
                          </button>
                          <button onClick={cancelEdit} className="text-red-600 hover:text-red-800 bg-red-50 p-1 rounded" title="Zrušiť">
                            <XCircle className="w-5 h-5" />
                          </button>
                        </td>
                      </>
                    ) : (
                      // Display Mode
                      <>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {record.declarationNumber}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          <div className="font-medium text-base">{record.partner.name}</div>
                          <div className="text-xs text-gray-500 mt-1">{record.partner.representative}</div>
                          <div className="text-[10px] text-gray-400 mt-1">{record.partnerType}</div>
                        </td>
                         <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs" title={record.partner.address}>
                          {record.partner.address}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {new Date(record.createdDate).toLocaleDateString('sk-SK')}
                        </td>
                        <td className="px-6 py-4 text-right text-sm font-medium">
                          <button onClick={() => startEdit(record)} className="text-blue-600 hover:text-blue-900 mr-3" title="Upraviť">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => deleteItem(record.id)} className="text-red-600 hover:text-red-900" title="Odstrániť">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    {searchTerm ? 'Nenašli sa žiadne záznamy zodpovedajúce hľadaniu.' : 'Register je zatiaľ prázdny.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer info */}
        <div className="bg-gray-50 border-t p-3 text-xs text-gray-500 text-center">
          Pre úpravu údajov kliknite na ikonu ceruzky. Zmeny sa automaticky uložia do registra.
        </div>
      </div>
    </div>
  );
};
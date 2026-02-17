import React from 'react';
import { DeclarationRecord } from '../types';
import { FileText, Trash2, RotateCcw } from 'lucide-react';

interface DeclarationHistoryProps {
  history: DeclarationRecord[];
  onLoad: (record: DeclarationRecord) => void;
  onDelete: (id: string) => void;
}

export const DeclarationHistory: React.FC<DeclarationHistoryProps> = ({ history, onLoad, onDelete }) => {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
        <p>Žiadne uložené deklarácie.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Register deklarácií</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Číslo
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Partner
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dátum vytvorenia
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {history.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {record.declarationNumber}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {record.partner.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(record.createdDate).toLocaleDateString('sk-SK')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                  <button
                    onClick={() => onLoad(record)}
                    className="text-blue-600 hover:text-blue-900 inline-flex items-center"
                    title="Načítať údaje"
                  >
                    <RotateCcw className="w-4 h-4 mr-1" />
                    Načítať
                  </button>
                  <button
                    onClick={() => onDelete(record.id)}
                    className="text-red-600 hover:text-red-900 inline-flex items-center"
                    title="Vymazať"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Zmazať
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
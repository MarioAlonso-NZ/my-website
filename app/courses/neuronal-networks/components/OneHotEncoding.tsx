import React, { useState } from 'react';

interface AnimalClass {
  id: string;
  label: string;
  emoji: string;
}

interface DataRow {
  id: number;
  classId: string;
}

const INITIAL_CLASSES: AnimalClass[] = [
  { id: 'duck', label: 'Duck', emoji: '🦆' },
  { id: 'beaver', label: 'Beaver', emoji: '🦫' },
  { id: 'walrus', label: 'Walrus', emoji: '🦭' },
];

// Matches the 5 rows shown in the Udacity lesson diagram
const INITIAL_ROWS: DataRow[] = [
  { id: 1, classId: 'duck' },
  { id: 2, classId: 'beaver' },
  { id: 3, classId: 'duck' },
  { id: 4, classId: 'walrus' },
  { id: 5, classId: 'beaver' },
];

export const OneHotEncoding: React.FC = () => {
  const [classes, setClasses] = useState<AnimalClass[]>(INITIAL_CLASSES);
  const [rows, setRows] = useState<DataRow[]>(INITIAL_ROWS);
  const [selectedRowId, setSelectedRowId] = useState<number>(1);
  const [newClassName, setNewClassName] = useState<string>('');

  const getClass = (classId: string) =>
    classes.find((c) => c.id === classId) || classes[0];

  const getOneHotVector = (classId: string): (0 | 1)[] =>
    classes.map((c) => (c.id === classId ? 1 : 0));

  const updateRowClass = (rowId: number, classId: string) => {
    setRows((prev) =>
      prev.map((r) => (r.id === rowId ? { ...r, classId } : r))
    );
    setSelectedRowId(rowId);
  };

  const addRow = (classId: string) => {
    const nextId = rows.length ? Math.max(...rows.map((r) => r.id)) + 1 : 1;
    setRows((prev) => [...prev, { id: nextId, classId }]);
    setSelectedRowId(nextId);
  };

  const removeRow = (rowId: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((r) => r.id !== rowId));
    if (selectedRowId === rowId) {
      const remaining = rows.find((r) => r.id !== rowId);
      if (remaining) setSelectedRowId(remaining.id);
    }
  };

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newClassName.trim();
    if (!trimmed) return;
    const id = trimmed.toLowerCase().replace(/\s+/g, '_');
    if (classes.some((c) => c.id === id)) return;

    setClasses((prev) => [...prev, { id, label: trimmed, emoji: '🐾' }]);
    setNewClassName('');
  };

  const selectedRow = rows.find((r) => r.id === selectedRowId) || rows[0];
  const selectedClass = getClass(selectedRow.classId);
  const selectedVector = getOneHotVector(selectedRow.classId);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            One-Hot Encoding
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Transform categorical classes into binary numerical columns—each row has a single{' '}
            <span className="font-mono font-bold text-indigo-700">1</span> (&ldquo;hot&rdquo;) and{' '}
            <span className="font-mono font-bold text-slate-700">0</span>s everywhere else.
          </p>
        </div>

        {/* Add Custom Class Form */}
        <form onSubmit={handleAddClass} className="flex gap-2">
          <input
            type="text"
            value={newClassName}
            onChange={(e) => setNewClassName(e.target.value)}
            placeholder="New class (e.g. Fox)"
            className="w-40 px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            + Add Class
          </button>
        </form>
      </div>

      {/* Side-by-Side Tables (Mirrors Lesson Diagram) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start mb-6">
        {/* Left: Raw Categorical Table */}
        <div className="lg:col-span-5 border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-800 text-white text-xs uppercase tracking-wider">
                <th className="py-2.5 px-3 text-left">Animal</th>
                <th className="py-2.5 px-3 text-center">Value</th>
                <th className="py-2.5 px-2 text-center w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => {
                const isSelected = row.id === selectedRow.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedRowId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-indigo-50' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2 px-3">
                      <select
                        value={row.classId}
                        onChange={(e) => updateRowClass(row.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full bg-white border border-slate-200 rounded-md px-2 py-1 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {classes.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.emoji} {c.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2 px-3 text-center font-mono text-slate-400 font-bold">
                      ?
                    </td>
                    <td className="py-2 px-2 text-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeRow(row.id);
                        }}
                        disabled={rows.length <= 1}
                        className="text-xs text-rose-500 hover:text-rose-700 disabled:opacity-25 cursor-pointer"
                        title="Remove row"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Center Arrow */}
        <div className="lg:col-span-1 flex items-center justify-center py-1 lg:py-16">
          <span className="text-emerald-500 text-2xl font-bold rotate-90 lg:rotate-0">
            ➜
          </span>
        </div>

        {/* Right: One-Hot Encoded Table */}
        <div className="lg:col-span-6 border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-sm border-collapse text-center">
            <thead>
              <tr className="bg-slate-800 text-white text-xs uppercase tracking-wider">
                <th className="py-2.5 px-3 text-left">Animal</th>
                {classes.map((c) => (
                  <th key={c.id} className="py-2.5 px-3 font-mono">
                    {c.label.toUpperCase()}?
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {rows.map((row) => {
                const animal = getClass(row.classId);
                const vec = getOneHotVector(row.classId);
                const isSelected = row.id === selectedRow.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedRowId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-indigo-50' : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2.5 px-3 text-left font-sans text-xs font-semibold text-slate-700 whitespace-nowrap">
                      {animal.emoji} {animal.label}
                    </td>
                    {vec.map((bit, idx) => (
                      <td key={idx} className="py-2.5 px-3">
                        <span
                          className={`inline-block w-7 h-7 leading-7 rounded-md text-xs font-bold ${
                            bit === 1
                              ? 'bg-indigo-600 text-white shadow-xs'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {bit}
                        </span>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Add Row Buttons */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
          Add Row:
        </span>
        {classes.map((c) => (
          <button
            key={c.id}
            onClick={() => addRow(c.id)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          >
            + {c.emoji} {c.label}
          </button>
        ))}
      </div>

      {/* Selected Row Vector Summary */}
      <div className="p-4 rounded-xl bg-slate-900 text-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            Selected Row Vector Representation
          </div>
          <div className="text-sm font-semibold mt-0.5">
            Row {rows.findIndex((r) => r.id === selectedRow.id) + 1}:{' '}
            <span className="text-sky-400">
              {selectedClass.emoji} {selectedClass.label}
            </span>
          </div>
        </div>
        <div className="font-mono text-base font-extrabold bg-slate-800 px-4 py-2 rounded-lg text-emerald-400 border border-slate-700">
          [{selectedVector.join(', ')}]
        </div>
      </div>
    </div>
  );
};

export default OneHotEncoding;
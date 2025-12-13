import { useMemo } from 'react';
import { useReactTable, getCoreRowModel, ColumnDef, flexRender } from '@tanstack/react-table';

type Equipment = {
  id: string;
  name: string;
  category: string;
  criticality: 'A'|'B'|'C'|'D'|'E';
  status: 'active'|'down'|'maintenance';
}

export default function EquipmentTable({ data = [] as Equipment[] }) {
  const columns = useMemo<ColumnDef<Equipment>[]>(() => [
    { header: 'ID', accessorKey: 'id' },
    { header: 'Nom', accessorKey: 'name' },
    { header: 'Catégorie', accessorKey: 'category' },
    { header: 'Criticité', accessorKey: 'criticality' },
    { header: 'Statut', accessorKey: 'status' }
  ], []);
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <div className="card">
      <table className="w-full">
        <thead>
          {table.getHeaderGroups().map(hg => (
            <tr key={hg.id}>
              {hg.headers.map(h => (
                <th key={h.id} className="text-left px-2 py-1 border-b border-white/10">
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.length === 0 ? (
            <tr><td colSpan={columns.length} className="px-2 py-3 opacity-70">Aucune donnée</td></tr>
          ) : table.getRowModel().rows.map(r => (
            <tr key={r.id} className="hover:bg-white/5">
              {r.getVisibleCells().map(c => (
                <td key={c.id} className="px-2 py-1 border-b border-white/5">
                  {flexRender(c.column.columnDef.cell, c.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

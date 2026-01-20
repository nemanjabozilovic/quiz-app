import { ScoreboardItem } from '@/features/scoreboard/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface ScoreboardTableProps {
  items: ScoreboardItem[];
}

export function ScoreboardTable({ items }: ScoreboardTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Username</TableHead>
            <TableHead className="text-right">Score</TableHead>
            <TableHead className="text-right">Correct</TableHead>
            <TableHead>Played At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                No scores yet
              </TableCell>
            </TableRow>
          ) : (
            items.map((item, index) => (
              <TableRow key={`${item.username}-${item.playedAt}`}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell>{item.username}</TableCell>
                <TableCell className="text-right font-semibold">{item.score}</TableCell>
                <TableCell className="text-right">{item.correctCount}</TableCell>
                <TableCell>
                  {new Date(item.playedAt).toLocaleString()}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

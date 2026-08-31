import { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { BoardSize, CellValue } from '../types/game';
import { Cell } from './Cell';

interface BoardProps {
  board: CellValue[];
  boardSize: BoardSize;
  onCellClick: (index: number) => void;
  winningLine: number[] | null;
  disabled: boolean;
}

export function Board({ board, boardSize, onCellClick, winningLine, disabled }: BoardProps) {
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Focus management
    if (cellRefs.current[focusedIndex]) {
      const button = cellRefs.current[focusedIndex]?.querySelector('button');
      button?.focus();
    }
  }, [focusedIndex]);

  const handleKeyDown = (e: KeyboardEvent, index: number) => {
    const row = Math.floor(index / boardSize);
    const col = index % boardSize;

    let newRow = row;
    let newCol = col;

    switch (e.key) {
      case 'ArrowUp':
        e.preventDefault();
        newRow = row > 0 ? row - 1 : boardSize - 1;
        break;
      case 'ArrowDown':
        e.preventDefault();
        newRow = row < boardSize - 1 ? row + 1 : 0;
        break;
      case 'ArrowLeft':
        e.preventDefault();
        newCol = col > 0 ? col - 1 : boardSize - 1;
        break;
      case 'ArrowRight':
        e.preventDefault();
        newCol = col < boardSize - 1 ? col + 1 : 0;
        break;
      case 'Home':
        e.preventDefault();
        newRow = 0;
        newCol = 0;
        break;
      case 'End':
        e.preventDefault();
        newRow = boardSize - 1;
        newCol = boardSize - 1;
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (!disabled && board[index] === null) {
          onCellClick(index);
        }
        return;
      default:
        return;
    }

    const newIndex = newRow * boardSize + newCol;
    setFocusedIndex(newIndex);
  };

  const gridClassName = {
    3: 'grid-cols-3',
    4: 'grid-cols-4',
    5: 'grid-cols-5',
  }[boardSize];

  const maxWidth = {
    3: 'max-w-sm',
    4: 'max-w-md',
    5: 'max-w-lg',
  }[boardSize];

  return (
    <div
      role="grid"
      aria-label={`${boardSize}x${boardSize} Game Board`}
      className={`grid ${gridClassName} gap-2 sm:gap-3 ${maxWidth} w-full mx-auto p-4`}
    >
      {board.map((value, index) => (
        <div
          key={index}
          role="gridcell"
          onKeyDown={(e) => handleKeyDown(e, index)}
          ref={(el) => {
            cellRefs.current[index] = el;
          }}
        >
          <Cell
            value={value}
            onClick={() => onCellClick(index)}
            isWinning={winningLine?.includes(index) || false}
            disabled={disabled}
            index={index}
          />
        </div>
      ))}
    </div>
  );
}

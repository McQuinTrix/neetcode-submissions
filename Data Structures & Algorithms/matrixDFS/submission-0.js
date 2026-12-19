class Solution {
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid) {
        function matrixDFS(rowIndex, colIndex, visited) {
            const rowLen = grid.length;
            const colLen = grid[0].length;

            if (rowIndex < 0 || colIndex < 0 
                || rowIndex >= rowLen || colIndex >= colLen 
                || visited.has(`${rowIndex}-${colIndex}`) 
                || grid[rowIndex][colIndex] === 1) {
                    return 0;
            } else if (rowIndex === rowLen - 1 && colIndex === colLen - 1) {
                return 1;
            }

            let count = 0;
            visited.add(`${rowIndex}-${colIndex}`);

            count += matrixDFS(rowIndex + 1, colIndex, visited);
            count += matrixDFS(rowIndex, colIndex + 1, visited);
            count += matrixDFS(rowIndex - 1, colIndex, visited);
            count += matrixDFS(rowIndex, colIndex - 1, visited);

            visited.delete(`${rowIndex}-${colIndex}`);

            return count;
        }

        return matrixDFS(0, 0, new Set());
    }
}

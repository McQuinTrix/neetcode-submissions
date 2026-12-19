class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(image, sr, sc, color) {
        const currentPixelValue = image[sr][sc];

        if(currentPixelValue === color) return image;

        function matDFS(row, col) {
            const rowLen = image.length;
            const colLen = image[0].length;

            if (row < 0 || col < 0 
                || row >= rowLen || col >= colLen 
                || image[row][col] !== currentPixelValue) {
                    return;
            } else if (image[row][col] === currentPixelValue) {
                image[row][col] = color;
            }
            console.log(row, col);

            matDFS(row + 1, col);
            matDFS(row, col + 1);
            matDFS(row - 1, col);
            matDFS(row, col - 1);

            return image;
        }

        return matDFS(sr, sc);
    }
}

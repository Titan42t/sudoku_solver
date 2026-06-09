console.log("Welcome to the Sudoku solver");
sudokuTable = document.querySelector("#sudoku");

sudoku = {
    data: {},
    emptyBoxes: 81,
    init(sudokuExample = false) {
        if(typeof sudokuExample === "object") {
            sudoku.data = sudokuExample;
        } else {
            // We declare each box as an empty array to put potential numbers
            for(x=1;x<=9;x++) {
                sudoku.data[x] = [];
                for(y=1;y<=9;y++) {
                    sudoku.data[x][y] = [];
                }
            }
        }

        sudoku.showSudoku();

        sudoku.countEmptyBoxesLeft();
        sudoku.setPotentialNumbers();
        sudoku.searchOnlyOnePotentialNumber();
    },
    showSudoku() {
        // We fill show the sudoku on the site
        boxes = sudokuTable.querySelectorAll("td");
        boxes.forEach(el => {
            rowNum = parseInt(el.closest("tr").dataset.row);
            colNum = parseInt(el.dataset.column);
            if(typeof sudoku.data[rowNum][colNum] === "number") {
                el.textContent = sudoku.data[rowNum][colNum].toString();
            } else {
                newHtml = "<div class='multipleValues'>";
                for(i=1;i<=9;i++) {
                    newHtml += "<div>"+(sudoku.data[rowNum][colNum].includes(i) ? i : "")+"</div>";
                }
                newHtml += "</div>";
                el.innerHTML = newHtml;
            }
        });
    },
    showCase(x, y) {
        sudokuCase = sudokuTable.querySelector("tr[data-row='"+x+"'] td[data-column='"+y+"']");
        if(typeof sudoku.data[x][y] === "number") {
            sudokuCase.innerHTML = sudoku.data[x][y].toString();
        } else {
            newHtml = "<div class='multipleValues'>";
            for(i=1;i<=9;i++) {
                newHtml += "<div>"+(sudoku.data[x][y].includes(i) ? i : "")+"</div>";
            }
            newHtml += "</div>";
            sudokuCase.innerHTML = newHtml;
        }
    },
    countEmptyBoxesLeft() {
        sudoku.emptyBoxes = 81;
        for(x=1;x<=9;x++) {
            for(y=1;y<=9;y++) {
                if(typeof sudoku.data[x][y] === "number") {
                    sudoku.emptyBoxes--;
                }
            }
        }
    },
    setPotentialNumbers() {
        // We complete the potential numbers
        for(x=1;x<=9;x++) {
            for(y=1;y<=9;y++) {
                if(typeof sudoku.data[x][y] !== "number") { // If we don't know the right number
                    sudoku.data[x][y] = [1,2,3,4,5,6,7,8,9];
                    for(k=1;k<=9;k++) { // We check all boxes of the same row
                        if(k === y) {
                            continue;
                        }
                        if(typeof sudoku.data[x][k] === "number") {
                            index = sudoku.data[x][y].indexOf(sudoku.data[x][k]);
                            if (index > -1) {
                                sudoku.data[x][y].splice(index, 1);
                            }
                        }
                    }
                    for(k=1;k<=9;k++) { // We check all boxes of the same column
                        if(k === x) {
                            continue;
                        }
                        if(typeof sudoku.data[k][y] === "number") {
                            index = sudoku.data[x][y].indexOf(sudoku.data[k][y]);
                            if (index > -1) {
                                sudoku.data[x][y].splice(index, 1);
                            }
                        }
                    }
                    // We check all boxes of the square
                    rowSquare = Math.ceil(y / 3); // Which square in the row
                    columnSquare = Math.ceil(x / 3); // Which square in the column
                    for(j=(rowSquare-1)*3+1;j<=rowSquare*3;j++) {
                        for(i=(columnSquare-1)*3+1;i<=columnSquare*3;i++) {
                            if(i === x && j === y) {
                                continue;
                            }
                            if(typeof sudoku.data[i][j] === "number") {
                                index = sudoku.data[x][y].indexOf(sudoku.data[i][j]);
                                if (index > -1) {
                                    sudoku.data[x][y].splice(index, 1);
                                }
                            }
                        }
                    }
                    sudoku.showCase(x, y);
                }
            }
        }
    },
    searchOnlyOnePotentialNumber() {
        // Now we check for case with only one potential value
        findOne = true;
        while(findOne === true) {
            findOne = false;
            for(x=1;x<=9;x++) {
                for(y=1;y<=9;y++) {
                    if(typeof sudoku.data[x][y] !== "number" && sudoku.data[x][y].length === 1) {
                        // We replace potential numbers by the right one
                        rightNumber = sudoku.data[x][y][0];
                        sudoku.data[x][y] = rightNumber;
                        sudoku.showCase(x,y);
                        findOne = true;

                        sudoku.removeNumberFromPotential(rightNumber, x, y);
                    }
                }
            }
        }
    },
    removeNumberFromPotential(value, x, y) { // We need the right value and the coordinates of its box
        // Remove number from potential numbers in the same row, column and square
        for(k=1;k<=9;k++) { // We check all boxes of the same row
            if(k === y) {
                continue;
            }
            if(typeof sudoku.data[x][k] !== "number") {
                index = sudoku.data[x][k].indexOf(value);
                if (index > -1) {
                    sudoku.data[x][k].splice(index, 1);
                    sudoku.showCase(x,k);
                }
            }
        }
        for(k=1;k<=9;k++) { // We check all boxes of the same column
            if(k === x) {
                continue;
            }
            if(typeof sudoku.data[k][y] !== "number") {
                index = sudoku.data[k][y].indexOf(value);
                if (index > -1) {
                    sudoku.data[k][y].splice(index, 1);
                    sudoku.showCase(k,y);
                }
            }
        }
        // We check all boxes of the square
        rowSquare = Math.ceil(y / 3); // Which square in the row
        columnSquare = Math.ceil(x / 3); // Which square in the column
        for(j=(rowSquare-1)*3+1;j<=rowSquare*3;j++) {
            for(i=(columnSquare-1)*3+1;i<=columnSquare*3;i++) {
                if(i === x && j === y) {
                    continue;
                }
                if(typeof sudoku.data[i][j] !== "number") {
                    index = sudoku.data[i][j].indexOf(value);
                    if (index > -1) {
                        sudoku.data[i][j].splice(index, 1);
                        sudoku.showCase(i,j);
                    }
                }
            }
        }
    }
}

let sudokuExample = {};
for(x=1;x<=9;x++) {
    sudokuExample[x] = [];
    for(y=1;y<=9;y++) {
        sudokuExample[x][y] = [];
    }
}
// We set the right numbers for the example
sudokuExample[1][2] = 1;
sudokuExample[1][4] = 5;
sudokuExample[1][5] = 2;
sudokuExample[1][7] = 4;
sudokuExample[1][8] = 3;
sudokuExample[2][3] = 8;
sudokuExample[2][6] = 6;
sudokuExample[3][1] = 5;
sudokuExample[3][3] = 3;
sudokuExample[3][4] = 7;
sudokuExample[3][5] = 9;
sudokuExample[3][7] = 2;
sudokuExample[4][2] = 2;
sudokuExample[4][3] = 7;
sudokuExample[4][6] = 9;
sudokuExample[4][9] = 5;
sudokuExample[5][2] = 3;
sudokuExample[5][3] = 6;
sudokuExample[5][4] = 2;
sudokuExample[5][5] = 4;
sudokuExample[5][9] = 7;
sudokuExample[6][1] = 9;
sudokuExample[6][3] = 4;
sudokuExample[6][5] = 7;
sudokuExample[6][6] = 3;
sudokuExample[6][8] = 6;
sudokuExample[7][2] = 7;
sudokuExample[7][5] = 8;
sudokuExample[7][8] = 1;
sudokuExample[8][4] = 9;
sudokuExample[8][5] = 6;
sudokuExample[8][7] = 7;
sudokuExample[8][9] = 4;
sudokuExample[9][4] = 3;
sudokuExample[9][7] = 6;

sudoku.init(sudokuExample);

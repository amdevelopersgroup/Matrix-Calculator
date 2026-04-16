function parseMatrix(str) {
  return str.split(";").map(row =>
    row.trim().split(" ").map(Number)
  );
}

function formatMatrix(matrix) {
  return matrix.map(row => row.join(" ")).join("\n");
}

function addMatrices() {
  const A = parseMatrix(document.getElementById("matrixA").value);
  const B = parseMatrix(document.getElementById("matrixB").value);

  if (A.length !== B.length || A[0].length !== B[0].length) {
    return document.getElementById("result").innerText = "Ошибка размеров";
  }

  let result = [];

  for (let i = 0; i < A.length; i++) {
    result[i] = [];
    for (let j = 0; j < A[i].length; j++) {
      result[i][j] = A[i][j] + B[i][j];
    }
  }

  document.getElementById("result").innerText = formatMatrix(result);
}

function multiplyMatrices() {
  const A = parseMatrix(document.getElementById("matrixA").value);
  const B = parseMatrix(document.getElementById("matrixB").value);

  if (A[0].length !== B.length) {
    return document.getElementById("result").innerText = "Ошибка умножения";
  }

  let result = [];

  for (let i = 0; i < A.length; i++) {
    result[i] = [];
    for (let j = 0; j < B[0].length; j++) {
      let sum = 0;
      for (let k = 0; k < B.length; k++) {
        sum += A[i][k] * B[k][j];
      }
      result[i][j] = sum;
    }
  }

  document.getElementById("result").innerText = formatMatrix(result);
}
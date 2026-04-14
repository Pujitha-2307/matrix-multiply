process.stdin.on("data", (data) => {
  const input = data.toString().trim().split(" ").map(Number);

  // Example: 2x2 matrices
  let a = [
    [input[0], input[1]],
    [input[2], input[3]]
  ];

  let b = [
    [input[4], input[5]],
    [input[6], input[7]]
  ];

  let result = [
    [
      a[0][0]*b[0][0] + a[0][1]*b[1][0],
      a[0][0]*b[0][1] + a[0][1]*b[1][1]
    ],
    [
      a[1][0]*b[0][0] + a[1][1]*b[1][0],
      a[1][0]*b[0][1] + a[1][1]*b[1][1]
    ]
  ];

  console.log(
    result[0][0], result[0][1],
    result[1][0], result[1][1]
  );
});

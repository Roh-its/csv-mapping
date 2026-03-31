// export function transformData(data, mapping, requiredFields) {
//   return data.map((row) => {
//     let newRow = {};

//     requiredFields.forEach(field => {
//       const sourceColumn = mapping[field];

//       if (sourceColumn && row[sourceColumn] !== undefined) {
//         newRow[field] = row[sourceColumn];
//       } else {
//         newRow[field] = "";
//       }
//     });

//     return newRow;
//   });
// }




export function transformData(data, mapping, requiredFields) {
  return data.map(row => {
    let newRow = {};

    requiredFields.forEach(field => {
      const source = mapping[field];
      newRow[field] = source ? row[source] || "" : "";
    });

    return newRow;
  });
}
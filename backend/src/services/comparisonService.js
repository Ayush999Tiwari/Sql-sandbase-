const normalize = (rows) => {
  return rows
    .map(row => JSON.stringify(row))
    .sort();
};

exports.compareResults = (userRows, expectedRows) => {
  const normalizedUser = normalize(userRows);
  const normalizedExpected = normalize(expectedRows);

  return JSON.stringify(normalizedUser) === JSON.stringify(normalizedExpected);
};
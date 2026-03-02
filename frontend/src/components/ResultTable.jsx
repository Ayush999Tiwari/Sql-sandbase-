export default function ResultTable({ rows }) {
  if (!rows || rows.length === 0) return <p>No Results</p>;

  const headers = Object.keys(rows[0]);

  return (
    <table>
      <thead>
        <tr>
          {headers.map((h) => <th key={h}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {headers.map((h) => <td key={h}>{row[h]}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
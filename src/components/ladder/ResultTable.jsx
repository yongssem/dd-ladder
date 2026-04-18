import PixelBox from '../pixel/PixelBox';
import { colorFor } from '../../lib/colors';

export default function ResultTable({ names, results, mapping }) {
  // mapping[i] = endCol (학생 i의 도착 결과 인덱스)
  return (
    <PixelBox>
      <h2 className="text-xl font-bold mb-3 text-center">🏆 사다리 결과</h2>
      <div className="overflow-x-auto pixel-scroll">
        <table className="result-table">
          <thead>
            <tr>
              <th>번호</th>
              <th>이름</th>
              <th>결과</th>
            </tr>
          </thead>
          <tbody>
            {names.map((name, i) => (
              <tr key={i}>
                <td style={{ background: colorFor(i), fontWeight: 'bold' }}>
                  {i + 1}
                </td>
                <td style={{ fontWeight: 'bold' }}>{name}</td>
                <td>{results[mapping[i]]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PixelBox>
  );
}

export function ForecastVisual() {
  return <div className="forecast-visual" aria-label="Abstract five-year outlook preview">
    <div className="preview-card">
      <div className="preview-top"><span>INDICATIVE OUTLOOK</span><span>YEAR 1—5</span></div>
      <svg className="main-chart" viewBox="0 0 410 190" role="img" aria-label="Three illustrative forecast lines rising over five years">
        <g className="chart-grid"><path d="M18 35H392M18 91H392M18 147H392" /></g>
        <path className="line conservative" pathLength="1" d="M22 147 C94 141 118 132 169 126 S258 111 302 103 S356 90 390 84" />
        <path className="line expected" pathLength="1" d="M22 147 C88 137 128 119 171 107 S255 84 302 67 S355 44 390 33" />
        <path className="line upside" pathLength="1" d="M22 147 C91 132 126 104 168 91 S250 55 302 40 S353 22 390 13" />
        <circle cx="390" cy="33" r="5" className="result-dot" />
      </svg>
      <div className="chart-legend"><span><i className="key key--grey" />Conservative</span><span><i className="key key--dark" />Expected</span><span><i className="key key--pink" />Upside</span></div>
      <div className="year-result"><span>YEAR 5</span><strong>+42%</strong><small>illustrative revenue</small></div>
    </div>
    <div className="year-pill"><strong>5 YEAR</strong><span>OUTLOOK</span></div>
    <div className="scenario-card"><strong>3</strong><span>SCENARIOS</span></div>
    <div className="mini-chart"><span>GROWTH PATH</span><svg viewBox="0 0 110 55" aria-hidden="true"><path d="M4 48L31 39L52 41L78 22L106 7"/><circle cx="106" cy="7" r="4" /></svg></div>
  </div>;
}

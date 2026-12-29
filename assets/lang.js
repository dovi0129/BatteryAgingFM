(() => {
  const KO = {
    status: "연구 프로젝트 페이지 · 결과 요약",
    subtitle: "운전 계획 조건부 리튬이온 배터리 열화 예측",
    navResults: "실험 결과",
    navFigures: "주요 그림",
    navScope: "적용 범위",
    codePrivate: "코드·가중치 비공개 (후속 연구 진행 중)",
    abstractTitle: "요약",
    abstractBody:
      "BatteryAgingFM은 같은 부분 운전 이력을 가진 리튬이온 배터리에서 두 미래 충전·운전 계획이 잔존 용량을 얼마나 다르게 만드는지 예측한다. 단일 고정 시험 조건 대신 두 미래 계획을 함께 전개해 정격 용량 대비 용량 차이 <em>D</em> = 100(<em>Q</em><sub>B</sub> &minus; <em>Q</em><sub>A</sub>)/<em>Q</em><sub>n</sub> (pp)와 80% 순응 예측구간을 산출하고, 구간이 0이나 동률 범위에 걸치면 판단을 유보한다. 합성 반사실 평가, 외부 물리 엔진 PyBaMM SPMe 전이 시험, 상용 실측 60셀(RWTH Aachen 48셀·Oxford Part 3 12셀)에서 고정 슬롯 의존성을 제거한 구조가 분포 외 충전 시각 부호 역전을 해소하고 실측 퓨샷 용량 오차를 6배 이상 줄였다.",
    stat1: "분포 외 충전 시각 방향 일치 <span class=\"nowrap\">(v1 &rarr; v2-B)</span>",
    stat2: "RWTH 48셀 K=3 용량 오차 <span class=\"nowrap\">(v1 &rarr; v2-B)</span>",
    stat3: "12시간 재묶음 최악 위상 오차 <span class=\"nowrap\">(v2-B &rarr; v2.1-B)</span>",
    stat4: "로컬 WASM 384일 두 계획 추론 (Chrome / Firefox p95)",
    overviewTitle: "핵심 아이디어",
    ov1: "<strong>위치·분할 불변 운전 묶음 표현.</strong> 고정 슬롯 합성곱을 지속시간 가중 물리 묶음 요약으로 대체해, 회생 제동이나 휴지 추가 때문에 슬롯 위치가 밀려도 계획 비교 부호가 뒤집히지 않게 한다.",
    ov2: "<strong>포화하지 않는 선형 경로 퓨샷 적응.</strong> <em>K</em> &ge; 1에서 최근 기준 시험 잔차를 선형 전달해 상용 셀의 용량 급락(knee)에서도 포화를 피하고, <em>K</em> = 0은 엄격한 제로샷으로 유지한다.",
    ov3: "<strong>창 위상·단기 이력 강건성 (v2.1).</strong> 무작위 위상 12시간 재묶음과 단기 이력 분기를 더해 합성 학습 이력과 실측 고정 창 기록 사이의 간극을 줄인다.",
    resultsTitle: "정량 실험 결과",
    resultsNote:
      "모든 수치는 정격 용량 대비 퍼센트포인트(pp) 단위의 3시드 평균이다. 80% 순응 예측구간은 합성 보정 분할(1,024셀)만으로 보정했다. 굵은 글씨는 행별 최고 성능이다. 모델 세대는 <code>v1</code>(고정 슬롯 기준선), <code>v2-A/B</code>(묶음 불변, 표준 동역학 단독 또는 급락·저열화 포함), <code>v2.1-A/B</code>(12시간 재묶음·단기 이력 추가)를 뜻한다.",
    t1Title: "표 1. 두 운전 계획 차이 예측 (D MAE, pp, 동일·분할 대조군 제외)",
    colBench: "평가 축",
    rowOodDir: "<code>test_ood</code> 충전 시각 방향 일치 (고정 규칙: 85.0%)",
    t2Title: "표 2. 상용 실측 셀 전이와 12시간 재묶음 오차 (현재 Q MAE, pp, 공통 질의)",
    colBench2: "평가 축",
    colBase: "현장 기준선",
    rowRepack: "12시간 창 재묶음 (검증 1,024셀, 4위상)",
    figuresTitle: "주요 결과 그림",
    cap1: "<strong>그림 1. 8축 통합 벤치마크 비교.</strong> 왼쪽은 합성 4축과 PyBaMM SPMe 2축의 계획 차이 <em>D</em> MAE(3시드 평균 및 최소&ndash;최대 범위)이며, 오른쪽은 상용 RWTH·Oxford Part 3 셀의 <em>K</em> = 0, 1, 3 현재 용량 <em>Q</em> MAE다.",
    cap2: "<strong>그림 2. 분포 외 충전 시각 방향 회복.</strong> <code>test_id</code>와 <code>test_ood</code>의 정렬 평균 용량 차이(95% 셀 부트스트랩 구간)를 보인다. 위치 합성곱을 제거하자 <code>v1</code>의 부호 역전(46.1%)이 해소되어 <code>v2-A</code>와 <code>v2-B</code>가 1,000일까지 참값을 따른다(84.4&ndash;85.7%).",
    cap3: "<strong>그림 3. 상용 RWTH 셀 퓨샷 적응.</strong> <code>v2-B</code>의 <em>K</em> = 3 오차 기준으로 고른 중앙·90분위·최악 셀(시드 17)이다. 선형 경로 적응기가 유계 <code>v1</code> 적응이 포화하는 급락 구간을 따라가 48셀 <em>K</em> = 3 MAE를 17.69 pp에서 2.40 pp로 낮춘다(<code>v2.1</code> 80% 구간 포함률 88%).",
    cap4: "<strong>그림 4. 12시간 재묶음 안정성과 저전압 민감도.</strong> 왼쪽은 검증 1,024셀 4위상 재묶음 오차로 <code>v2.1-B</code>가 최악 위상 오차를 5.80 pp에서 2.92 pp로, &minus;10 pp 미만 이탈을 15.7%에서 0.11%로 줄인다. 오른쪽은 마지막 10묶음 전압 하한 이동 실험으로 급락 학습군(<code>v2-B</code>, <code>v2.1-B</code>)의 하향 민감도가 표준 단독 <code>v2-A</code>보다 큰 원인을 보인다.",
    scopeTitle: "적용 범위와 한계",
    lim1: "<strong>외부 물리 엔진 전이 (PyBaMM SPMe).</strong> 문헌 기본 계수(<code>OKane2022</code>)의 32일 계획 차이는 <code>test_id</code>보다 19&ndash;260배 작아, SPMe와 합성 저열화층에서는 모든 신경망의 <em>D</em> MAE가 <code>D=0</code> 기준선보다 크다.",
    lim2: "<strong>실측 반사실 범위와 표 형식 기준선.</strong> 실측 셀에는 단일 운전 궤적만 있어 RWTH와 Oxford Part 3에서는 계획 차이 <em>D</em> 대신 용량 <em>Q</em>를 평가한다. <em>K</em> = 3에서는 RWTH에서 <code>linear_efc</code>(1.85 pp), Oxford Part 3에서 <code>hist_gbdt</code>(0.76 pp)와 <code>linear_efc</code>(1.04 pp)가 더 낮은 오차를 기록한다.",
    lim3: "<strong>고율 순열 외삽 (2&ndash;3 C).</strong> 훈련 상한(1 C)을 넘는 <code>test_ood</code> <code>ess_permute</code>에서는 자기 발열로 참 부호의 35.2%가 역전되며, <code>v2</code>와 <code>v2.1</code>은 저율 부호를 유지해 방향 일치율이 약 45%에 머문다.",
    lim4: "<strong>실측 자료 평가 지위.</strong> Oxford Part 3는 <code>v2</code>의 독립 보류 시험 자료이며, <code>v2.1</code>에서는 RWTH와 Oxford Part 3 모두 이미 결과를 본 자료다.",
    footNote:
      "학습 코드, 시뮬레이터 구현, 내보낸 ONNX 모델 가중치는 후속 연구 진행을 위해 비공개 저장소에서 관리한다.",
    footSources:
      "<strong>인용한 공개 데이터셋:</strong> RWTH Aachen 48셀 데이터셋, Li et al. (2021), <em>Journal of Power Sources</em> (<a href=\"https://doi.org/10.1016/j.jpowsour.2021.230024\" target=\"_blank\" rel=\"noopener noreferrer\">DOI</a>, <a href=\"https://publications.rwth-aachen.de/record/818642\" target=\"_blank\" rel=\"noopener noreferrer\">CC BY 4.0</a>) &middot; Oxford Path Dependent Battery Degradation Dataset 3 (<a href=\"https://ora.ox.ac.uk/objects/uuid:78f66fa8-deb9-468a-86f3-63983a7391a9\" target=\"_blank\" rel=\"noopener noreferrer\">ORA</a>, ODbL) &middot; PyBaMM (BSD-3-Clause).",
  };

  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const EN = Object.fromEntries(nodes.map((el) => [el.dataset.i18n, el.innerHTML]));
  const buttons = [...document.querySelectorAll(".lang-switch button")];

  function apply(lang) {
    const dict = lang === "ko" ? KO : EN;
    document.documentElement.lang = lang;
    for (const el of nodes) {
      const key = el.dataset.i18n;
      if (key in dict) el.innerHTML = dict[key];
    }
    for (const btn of buttons) {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    }
  }

  for (const btn of buttons) {
    btn.addEventListener("click", () => apply(btn.dataset.lang));
  }
})();

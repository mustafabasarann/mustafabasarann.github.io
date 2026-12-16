import { useEffect, useState } from 'react';
import type { ProjectDossier } from '../data/portfolioData';

interface AsciiProjectArtProps {
  mode: ProjectDossier['asciiMode'];
}

export function AsciiProjectArt({ mode }: AsciiProjectArtProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % 24), 220);
    return () => window.clearInterval(id);
  }, []);

  const renderArt = (): string => {
    const phase = tick % 4;
    const pulse = ['[●]', '[◎]', '[○]', '[◎]'][phase];
    const bar = '█'.repeat((tick % 8) + 2) + '░'.repeat(8 - (tick % 8));

    switch (mode) {
      case 'radar': {
        const beam = ['/', '─', '\\', '|'][phase];
        const target = phase % 2 === 0 ? '<DRONE_01>' : '[LOCKED!!]';
        return [
          '      .-------.   KIRAY-2026 // BoT-SORT + PID',
          `    .'   ${beam}     '.  AZ_SPD: +1420 st/s | NFZ: OK`,
          `   /     ${beam}  ${target}`,
          `  |  ----+----  |  RANGE : 11.4m (HC-SR04)`,
          `   \\     ${beam}     /   STATE : ARMED_TRACK`,
          `    '.   ${beam}   .'    STREAM: 127.0.0.1:8767`,
          "      '-------'",
        ].join('\n');
      }
      case 'agents': {
        const flow = ['==>', '==>', '-->', '>>>'][phase];
        return [
          '  +----------------+       +------------------+',
          `  | USER QUERY ${pulse} | ${flow}  | LANGGRAPH ROUTER |`,
          '  +----------------+       +--------+---------+',
          '                 ___________________|___________________',
          '                |                   |                   |',
          '          +-----v-----+       +-----v-----+       +-----v-----+',
          '          | RISK AGENT|       | RAG/FILING|       | MCP TOOLS |',
          `          | ${bar} |       | ETL INDEX |       | LIVE FEED |`,
          '          +-----------+       +-----------+       +-----------+',
        ].join('\n');
      }
      case 'rover': {
        const scan = ['[SCAN_L]', '[SCAN_C]', '[SCAN_R]', '[INFER ]'][phase];
        return [
          '        _____________________________  RASPBERRY PI 4 (ARM64)',
          `       /  VLM ON-DEVICE ${scan}   \\  CLOUD: 0% OFFLINE`,
          '      |   [CAM] ===> [QUANT_VLM]     |',
          '      |_______|______________________|',
          '        ( O )                   ( O )  ACTUATION: NOMINAL',
          `   ~~~^^^~~~^^^~~~^^^~~~^^^~~~^^^~~~   PATH: ${bar}`,
        ].join('\n');
      }
      case 'steelpipe': {
        const temp = 840 + (tick % 5) * 4;
        return [
          '  ========================================================',
          `  [PIPE-MILL] // 833 RECORDS // 142 ORDERS // ${temp}°C`,
          '  ========================================================',
          '    C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15  =>  IIW Ceq',
          `    XGBoost + LightGBM + RF  ${pulse}  GroupKFold(zero_overlap)`,
          `    IsolationForest Anomaly  ${bar}  42/833 FLAGGED`,
          '  ========================================================',
        ].join('\n');
      }
      case 'ast': {
        return [
          '  recipe VeganCake begin',
          '    |--> DeclNode(butter : Ingredient("butter", 250))',
          `    |--> ScaleStmt(butter * 0.5)   ${pulse} TYPE_CHECK: OK`,
          '    |--> SubStmt(eggs -> "flax egg" qty=3)',
          `    |--> RepeatLoop [iter=${(tick % 4) + 1}/4] ${bar}`,
          '  end  // Lexer -> Parser -> AST -> TypeChecker -> Eval',
        ].join('\n');
      }
      case 'orderbook': {
        const price = (142.4 + (tick % 6) * 0.15).toFixed(2);
        return [
          '  +-------------------+   select() SINGLE-THREADED MUX',
          `  | ServerTrd (C11)   |===> UDP TICKER : ASELS $${price} ${pulse}`,
          '  | 512B Line Buffers |',
          '  +----+---------+----+',
          '       |         |',
          `  [TRADER]     [ANALYST]   QUEUE: ${bar}`,
          '  BUY/SELL     PRICE/RPT   WARNINGS: 0 (-Wall -Wextra)',
        ].join('\n');
      }
      case 'bert': {
        return [
          '  INPUT : "Sonunda [MASK] yoluna çıktı."  (PET_GROUP=Death)',
          '  --------------------------------------------------------',
          `  BERTurk Ambiguity-Aware 30% Mask  ${pulse}`,
          `  TF-IDF Baseline (5-Fold OOF) : 0.4087  [████░░░░░░]`,
          `  BERTurk Fold-0 Dev Macro-F1  : 0.6658  [${bar}]`,
        ].join('\n');
      }
      case 'biochar': {
        return [
          '  [MICROALGAE] ==> [PYROLYSIS BIOCHAR] ==> [SCM CEMENT MIX]',
          `  CO2 REDUCTION TARGET : -53% by 2050   ${pulse}`,
          `  CARBON SEQUESTRATION : [${bar}]`,
          '  TÜBİTAK 2209-A // CRADLE-TO-GATE LCA REPORT COMPLETE',
        ].join('\n');
      }
    }
  };

  return (
    <div className="border-2 border-[var(--fg)] bg-[var(--bg-elevated)] p-4 overflow-x-auto spine-glow">
      <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-widest text-[var(--grey)]">
        <span>LIVE SCHEMATIC // {mode.toUpperCase()}</span>
        <span>FRAME #{String(tick).padStart(2, '0')}</span>
      </div>
      <pre className="font-mono-ui text-xs sm:text-sm leading-snug text-[var(--fg)] whitespace-pre">
        {renderArt()}
      </pre>
    </div>
  );
}

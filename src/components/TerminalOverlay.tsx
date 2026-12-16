import { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/portfolioData';
import {
  ARCHIVE_ITEMS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

interface TerminalOverlayProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  onSetLang: (l: Lang) => void;
  crtEnabled: boolean;
  onSetCrt: (v: boolean) => void;
  onOpenProject: (slug: string) => void;
}

interface LogEntry {
  cmd?: string;
  output: string;
}

const COMMANDS = [
  'help',
  'whoami',
  'neofetch',
  'ls',
  'cat cv',
  'cv',
  'projects',
  'open',
  'skills',
  'experience',
  'contact',
  'lang',
  'crt',
  'clear',
  'exit',
];

export function TerminalOverlay({
  open,
  onClose,
  lang,
  onSetLang,
  crtEnabled,
  onSetCrt,
  onOpenProject,
}: TerminalOverlayProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      output: [
        'MUSTAFA.SYS CRT SHELL v2.6 — Gebze Technical University',
        'Type "help" for available commands, or "neofetch" for system summary.',
      ].join('\n'),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs, open]);

  if (!open) return null;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    let output = '';

    if (cmd === 'clear') {
      setLogs([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    if (cmd === 'help') {
      output = [
        'AVAILABLE COMMANDS:',
        '  whoami                      -> Identity & current GTU status',
        '  neofetch                    -> ASCII emblem + system specifications',
        '  ls                          -> List portfolio sections & archives',
        '  projects                    -> List all project dossiers & slugs',
        '  open <slug>                 -> Open project dossier modal (e.g. open kiray-air-defense)',
        '  experience                  -> Print field experience summary',
        '  skills                      -> Print categorized technical stack',
        '  cat cv                      -> Print condensed CV summary',
        '  cv [en|tr]                  -> Download EN or TR 1-page PDF resume',
        '  contact                     -> Show GitHub, LinkedIn & email',
        '  lang <en|tr>                -> Switch site language',
        '  crt <on|off>                -> Toggle subtle CRT scanlines',
        '  clear | exit                -> Clear terminal or close overlay',
      ].join('\n');
    } else if (cmd === 'whoami') {
      output = `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.degree[lang]} @ ${PROFILE.university[lang]} | GPA ${PROFILE.gpa}`;
    } else if (cmd === 'neofetch') {
      output = [
        '  __  __ ____    mustafa@gtu-cse',
        ' |  \\/  | __ )   -----------------------------',
        ` | |\\/| |  _ \\   OS      : GTU Computer Eng. (4th Yr)`,
        ` | |  | | |_) |  GPA     : ${PROFILE.gpa}`,
        ` |_|  |_|____/   FOCUS   : Multi-Agent AI / CV / Systems`,
        `                 LANGS   : ${PROFILE.languages[lang]}`,
        `                 CRT     : ${crtEnabled ? 'ON' : 'OFF'}`,
        `                 REPOS   : KIRAY2026 | MoneyFast | AgroAI | steelpipe | gtu-cse`,
      ].join('\n');
    } else if (cmd === 'ls') {
      output = [
        'drwxr-xr-x  about/',
        'drwxr-xr-x  experience/      (4 entries: Intertech, KIRAY, xAI, GTU Robotics)',
        `drwxr-xr-x  projects/        (${PROJECTS.length} interactive dossiers)`,
        `drwxr-xr-x  gtu-cse-archive/ (${ARCHIVE_ITEMS.length} coursework & algorithm records)`,
      ].join('\n');
    } else if (cmd === 'projects') {
      output = PROJECTS.map(
        (p) => `  [${p.code}] ${p.slug.padEnd(22)} :: ${p.title[lang]}`,
      ).join('\n');
    } else if (cmd === 'open') {
      const target = PROJECTS.find(
        (p) => p.slug === arg || p.code.toLowerCase() === arg,
      );
      if (target) {
        onOpenProject(target.slug);
        onClose();
        return;
      }
      output = `Project "${arg}" not found. Run "projects" to list valid slugs.`;
    } else if (cmd === 'experience') {
      output = EXPERIENCES.map(
        (e) => `* ${e.company} — ${e.role[lang]} (${e.period[lang]})\n  ${e.summary[lang]}`,
      ).join('\n\n');
    } else if (cmd === 'skills') {
      output = SKILL_GROUPS.map(
        (g) => `${g.label[lang].toUpperCase()}: ${g.items.join(', ')}`,
      ).join('\n');
    } else if (trimmed.toLowerCase() === 'cat cv') {
      output = `${PROFILE.name}\n${PROFILE.university[lang]} — ${PROFILE.degree[lang]} (GPA ${PROFILE.gpa})\n\n${PROFILE.bio[lang]}`;
    } else if (cmd === 'cv') {
      if (arg === 'en' || arg === 'tr') {
        const filename =
          arg === 'en' ? 'Mustafa_Basaran_CV_EN.pdf' : 'Mustafa_Basaran_CV_TR.pdf';
        const link = document.createElement('a');
        link.href = `/cv/${filename}`;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        output = `Downloading /cv/${filename} ...`;
      } else {
        output = [
          'AVAILABLE RESUME PDFs:',
          '  EN : https://mustafabasarann.github.io/cv/Mustafa_Basaran_CV_EN.pdf  (run "cv en")',
          '  TR : https://mustafabasarann.github.io/cv/Mustafa_Basaran_CV_TR.pdf  (run "cv tr")',
        ].join('\n');
      }
    } else if (cmd === 'contact') {
      output = [
        `EMAIL    : ${PROFILE.email}`,
        `GITHUB   : ${PROFILE.github}`,
        `LINKEDIN : ${PROFILE.linkedin}`,
        `LOCATION : ${PROFILE.location[lang]}`,
      ].join('\n');
    } else if (cmd === 'lang') {
      if (arg === 'en' || arg === 'tr') {
        onSetLang(arg);
        output = `Language set to ${arg.toUpperCase()}.`;
      } else {
        output = 'Usage: lang en | lang tr';
      }
    } else if (cmd === 'crt') {
      if (arg === 'on' || arg === 'off') {
        onSetCrt(arg === 'on');
        output = `CRT scanline overlay ${arg.toUpperCase()}.`;
      } else {
        output = 'Usage: crt on | crt off';
      }
    } else {
      output = `Command not found: "${trimmed}". Type "help" for available commands.`;
    }

    setLogs((prev) => [...prev, { cmd: trimmed, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setHistory((h) => [input.trim(), ...h]);
    setHistIdx(-1);
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      if (history[next] !== undefined) {
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = histIdx - 1;
      if (next < 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const lower = input.toLowerCase();
      if (lower.startsWith('open ')) {
        const prefix = lower.slice(5);
        const match = PROJECTS.find((p) => p.slug.startsWith(prefix));
        if (match) setInput(`open ${match.slug}`);
      } else {
        const match = COMMANDS.find((c) => c.startsWith(lower));
        if (match) setInput(match);
      }
    }
  };

  return (
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Interactive CRT Terminal"
      className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/70 p-3 md:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl border-2 border-[var(--fg)] bg-[var(--bg)] shadow-[0_0_24px_var(--glow)] flex flex-col max-h-[82vh]"
      >
        {/* Window bar */}
        <div className="flex items-center justify-between border-b border-[var(--fg)]/35 px-4 py-2 text-xs uppercase tracking-widest bg-[var(--bg-elevated)]">
          <span>TERMINAL // mustafa@gtu:~</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => runCommand('neofetch')}
              className="min-h-[38px] sm:min-h-[28px] border border-[var(--fg)]/40 px-2.5 py-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
            >
              [neofetch]
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] sm:min-h-[28px] bg-[var(--accent)] px-2.5 py-0.5 font-bold text-[var(--bg)] hover:bg-[var(--accent-hover)] accent-glow transition-colors"
            >
              [ESC ×]
            </button>
          </div>
        </div>

        {/* Scrollable output with native wheel scroll preserved */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3 text-xs sm:text-sm font-mono-ui"
        >
          {logs.map((entry, idx) => (
            <div key={idx} className="space-y-1">
              {entry.cmd && (
                <div className="text-[var(--grey)]">
                  <span className="text-[var(--accent)] font-bold accent-text-glow">
                    mustafa@gtu:~$
                  </span>{' '}
                  {entry.cmd}
                </div>
              )}
              <pre className="whitespace-pre-wrap break-words text-[var(--fg)] leading-relaxed">
                {entry.output}
              </pre>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input prompt */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-[var(--fg)]/35 px-4 py-2.5 flex items-center gap-2 text-xs sm:text-sm bg-[var(--bg-elevated)]"
        >
          <span className="font-bold shrink-0 text-[var(--accent)] accent-text-glow">
            mustafa@gtu:~$
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-4 w-2 shrink-0 bg-[var(--accent)] animate-pulse accent-glow"
          />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='type "help" or "open kiray-air-defense"...'
            aria-label="Terminal command input"
            style={{ caretColor: 'var(--accent)' }}
            className="w-full bg-transparent text-[var(--fg)] placeholder:text-[var(--grey)]/70 focus:outline-none cursor-text"
          />
        </form>
      </div>
    </div>
  );
}

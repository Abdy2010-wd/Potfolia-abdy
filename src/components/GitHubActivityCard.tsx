import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsApiResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

interface GitHubUserResponse {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface GitHubActivityCardProps {
  username: string;
  onChangeUsername: (nextUsername: string) => void;
}

type YearOption = 'last' | '2026' | '2025';

const SAMPLE_USERNAME = 'sindresorhus';
const YEAR_OPTIONS: Array<{ value: YearOption; label: string }> = [
  { value: 'last', label: 'Last year' },
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
];

const LEVEL_COLORS: Record<number, string> = {
  0: '#ECECE8',
  1: '#DBEAFE',
  2: '#93C5FD',
  3: '#3B82F6',
  4: '#1D4ED8',
};

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function sanitizeUsername(raw: string): string {
  const trimmed = raw.trim().replace(/^@/, '');
  const match = trimmed.match(/github\.com\/([^/?#]+)/i);
  const candidate = match ? match[1] : trimmed;
  return candidate.replace(/[^a-zA-Z0-9-]/g, '').slice(0, 39);
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTH_NAMES[m - 1]} ${d}, ${y}`;
}

export function GitHubActivityCard({
  username,
  onChangeUsername,
}: GitHubActivityCardProps) {
  const activeUsername = username.trim() || SAMPLE_USERNAME;
  const isSample = !username.trim();

  const [inputValue, setInputValue] = useState(username);
  const [year, setYear] = useState<YearOption>('last');
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [userMeta, setUserMeta] = useState<GitHubUserResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    setInputValue(username);
  }, [username]);

  const fetchActivity = useCallback(
    async (targetUser: string, targetYear: YearOption, signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      setHoveredDay(null);

      try {
        const contribUrl = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
          targetUser
        )}?y=${encodeURIComponent(targetYear)}`;
        const userUrl = `https://api.github.com/users/${encodeURIComponent(targetUser)}`;

        const [contribRes, userRes] = await Promise.all([
          fetch(contribUrl, { signal }),
          fetch(userUrl, { signal }).catch(() => null),
        ]);

        if (!contribRes.ok) {
          if (contribRes.status === 404) {
            throw new Error(`GitHub user "@${targetUser}" was not found.`);
          }
          throw new Error(`Unable to load contributions (HTTP ${contribRes.status}).`);
        }

        const contribData = (await contribRes.json()) as ContributionsApiResponse;
        const list = Array.isArray(contribData.contributions)
          ? contribData.contributions
          : [];

        const apiTotal =
          targetYear === 'last'
            ? contribData.total?.lastYear
            : contribData.total?.[targetYear];

        setDays(list);
        setTotalCount(
          typeof apiTotal === 'number'
            ? apiTotal
            : list.reduce((sum, item) => sum + item.count, 0)
        );

        if (userRes && userRes.ok) {
          const parsedUser = (await userRes.json()) as GitHubUserResponse;
          setUserMeta(parsedUser);
        } else {
          setUserMeta(null);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setDays([]);
        setTotalCount(0);
        setUserMeta(null);
        setError(
          err instanceof Error
            ? err.message
            : 'Could not reach the GitHub activity API.'
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    void fetchActivity(activeUsername, year, controller.signal);
    return () => controller.abort();
  }, [activeUsername, year, fetchActivity]);

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const clean = sanitizeUsername(inputValue);
    onChangeUsername(clean);
  };

  // Group daily records into Sunday-to-Saturday week columns + month label positions
  const { weeks, monthLabels, activeDays, longestStreak, currentStreak } = useMemo(() => {
    if (days.length === 0) {
      return {
        weeks: [] as Array<Array<ContributionDay | null>>,
        monthLabels: [] as Array<{ weekIndex: number; label: string }>,
        activeDays: 0,
        longestStreak: 0,
        currentStreak: 0,
      };
    }

    let active = 0;
    let bestStreak = 0;
    let running = 0;

    for (const day of days) {
      if (day.count > 0) {
        active += 1;
        running += 1;
        if (running > bestStreak) bestStreak = running;
      } else {
        running = 0;
      }
    }

    // Current streak up to latest day (allowing today to be 0 if yesterday had commits)
    let tailStreak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) {
        tailStreak += 1;
      } else if (i === days.length - 1) {
        continue;
      } else {
        break;
      }
    }

    const firstDate = new Date(`${days[0].date}T00:00:00Z`);
    const leadingBlanks = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();

    const padded: Array<ContributionDay | null> = [
      ...Array<null>(leadingBlanks).fill(null),
      ...days,
    ];

    const cols: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      cols.push(slice);
    }

    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;
    cols.forEach((week, weekIndex) => {
      const firstReal = week.find((cell): cell is ContributionDay => cell !== null);
      if (!firstReal) return;
      const monthIdx = Number(firstReal.date.split('-')[1]) - 1;
      if (monthIdx !== lastMonth && monthIdx >= 0 && monthIdx < 12) {
        // Avoid crowded label right next to previous month
        if (labels.length === 0 || weekIndex - labels[labels.length - 1].weekIndex >= 3) {
          labels.push({ weekIndex, label: MONTH_NAMES[monthIdx] });
        }
        lastMonth = monthIdx;
      }
    });

    return {
      weeks: cols,
      monthLabels: labels,
      activeDays: active,
      longestStreak: bestStreak,
      currentStreak: tailStreak,
    };
  }, [days]);

  return (
    <div className="mt-12 bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8">
      {/* Header row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#111113]">
              GitHub Coding Activity
            </h3>
            <a
              href={`https://github.com/${encodeURIComponent(activeUsername)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-sm font-mono text-[#2563EB] hover:underline"
            >
              <span>@{activeUsername}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-1 text-xs text-[#52525B]">
            {isSample
              ? 'Showing live sample activity — enter your GitHub username to display your own contribution graph.'
              : 'Live contribution history fetched from GitHub.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Interactive username form */}
          <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
            <label htmlFor="gh-username-input" className="sr-only">
              GitHub username
            </label>
            <input
              id="gh-username-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Your GitHub username"
              className="w-44 sm:w-48 px-3 py-1.5 text-xs font-mono bg-[#F7F7F5] border border-[#E4E4E7] rounded-lg text-[#111113] placeholder:text-[#71717A] focus:bg-white focus:border-[#2563EB] focus:outline-none min-h-[36px]"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#111113] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
            >
              Load
            </button>
          </form>

          {/* Year selector tabs */}
          <div
            role="tablist"
            aria-label="Contribution timeframe"
            className="inline-flex items-center gap-0.5 p-1 bg-[#ECECE8] rounded-lg"
          >
            {YEAR_OPTIONS.map((opt) => {
              const active = year === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setYear(opt.value)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[28px] ${
                    active
                      ? 'bg-white text-[#111113] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111113]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Summary metrics strip */}
      <dl className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E4E7] border-b border-[#E4E4E7] py-4 gap-y-3">
        <div className="pr-4">
          <dt className="text-xs text-[#52525B]">
            Contributions ({year === 'last' ? 'past 12 mo' : year})
          </dt>
          <dd className="mt-1 font-mono text-xl font-medium text-[#111113] tabular-nums">
            {loading ? '—' : totalCount.toLocaleString()}
          </dd>
        </div>
        <div className="pl-4 sm:px-5">
          <dt className="text-xs text-[#52525B]">Active days</dt>
          <dd className="mt-1 font-mono text-xl font-medium text-[#111113] tabular-nums">
            {loading ? '—' : `${activeDays} / ${days.length || 365}`}
          </dd>
        </div>
        <div className="pr-4 sm:px-5 pt-3 sm:pt-0">
          <dt className="text-xs text-[#52525B]">Longest streak</dt>
          <dd className="mt-1 font-mono text-xl font-medium text-[#111113] tabular-nums">
            {loading ? '—' : `${longestStreak} days`}
          </dd>
        </div>
        <div className="pl-4 sm:pl-5 pt-3 sm:pt-0">
          <dt className="text-xs text-[#52525B]">
            {userMeta ? 'Public repositories' : 'Current streak'}
          </dt>
          <dd className="mt-1 font-mono text-xl font-medium text-[#111113] tabular-nums">
            {loading
              ? '—'
              : userMeta
              ? userMeta.public_repos.toLocaleString()
              : `${currentStreak} days`}
          </dd>
        </div>
      </dl>

      {/* Heatmap body */}
      <div className="pt-6">
        {loading ? (
          <div
            aria-busy="true"
            aria-label="Loading GitHub contribution heatmap"
            className="h-[132px] w-full rounded-lg bg-[#F7F7F5] border border-[#E4E4E7] flex items-center justify-center text-xs text-[#52525B]"
          >
            Loading contribution heatmap for @{activeUsername}...
          </div>
        ) : error ? (
          <div
            role="alert"
            className="py-8 px-4 rounded-xl bg-[#F7F7F5] border border-[#E4E4E7] text-center space-y-3"
          >
            <p className="text-sm text-[#111113] font-medium">{error}</p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => void fetchActivity(activeUsername, year)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#111113] bg-white border border-[#E4E4E7] hover:border-[#111113] rounded-lg transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
              {!isSample && (
                <button
                  type="button"
                  onClick={() => onChangeUsername('')}
                  className="text-xs font-medium text-[#2563EB] hover:underline"
                >
                  View sample graph
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto pb-2">
              <div className="inline-block min-w-full">
                {/* Month labels */}
                <div className="flex items-end mb-2 pl-8 text-[11px] font-mono text-[#52525B] relative h-4">
                  {monthLabels.map((item) => (
                    <span
                      key={`${item.label}-${item.weekIndex}`}
                      style={{ left: `calc(2rem + ${item.weekIndex * 15}px)` }}
                      className="absolute leading-none"
                    >
                      {item.label}
                    </span>
                  ))}
                </div>

                {/* Weekday labels + week columns */}
                <div className="flex gap-2">
                  <div className="grid grid-rows-7 gap-[3px] text-[10px] font-mono text-[#71717A] w-6 shrink-0 leading-none items-center">
                    <span />
                    <span>Mon</span>
                    <span />
                    <span>Wed</span>
                    <span />
                    <span>Fri</span>
                    <span />
                  </div>

                  <div
                    className="flex gap-[3px]"
                    role="grid"
                    aria-label={`GitHub contributions heatmap for ${activeUsername}`}
                    onMouseLeave={() => setHoveredDay(null)}
                  >
                    {weeks.map((week, weekIdx) => (
                      <div key={weekIdx} className="grid grid-rows-7 gap-[3px]">
                        {week.map((day, dayIdx) => {
                          if (!day) {
                            return (
                              <span
                                key={`empty-${weekIdx}-${dayIdx}`}
                                className="w-[12px] h-[12px] rounded-[2px]"
                              />
                            );
                          }
                          const isSelected = hoveredDay?.date === day.date;
                          return (
                            <button
                              key={day.date}
                              type="button"
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              aria-label={`${day.count} ${
                                day.count === 1 ? 'contribution' : 'contributions'
                              } on ${formatReadableDate(day.date)}`}
                              style={{
                                backgroundColor:
                                  LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0],
                              }}
                              className={`w-[12px] h-[12px] rounded-[2px] transition-transform duration-100 focus:outline-none ${
                                isSelected ? 'ring-1 ring-[#111113] scale-125' : ''
                              }`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive readout + color legend */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#52525B]">
              <p className="font-mono tabular-nums min-h-[18px]">
                {hoveredDay ? (
                  <>
                    <span className="text-[#111113] font-medium">
                      {hoveredDay.count}{' '}
                      {hoveredDay.count === 1 ? 'contribution' : 'contributions'}
                    </span>{' '}
                    · {formatReadableDate(hoveredDay.date)}
                  </>
                ) : (
                  'Hover or focus any square to inspect daily commits'
                )}
              </p>

              <div className="flex items-center gap-1.5 shrink-0">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span
                    key={lvl}
                    style={{ backgroundColor: LEVEL_COLORS[lvl] }}
                    className="w-[11px] h-[11px] rounded-[2px] inline-block border border-black/5"
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CITY_POINTS, LAND_PATH, LAT_LINES, LON_LINES, MAP_HEIGHT, MAP_WIDTH } from '../../data/map-geometry';
import type { RouteStop } from '../../data/content';
import { cn } from '../../lib/utils';

interface RouteMapProps {
  stops: RouteStop[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  labels?: boolean;
}

const LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }
> = {
  moscow: { dx: 11, dy: 4, anchor: 'start' },
  riga: { dx: -11, dy: -7, anchor: 'end' },
  mitau: { dx: -11, dy: 10, anchor: 'end' },
  libau: { dx: -11, dy: 9, anchor: 'end' },
  konigsberg: { dx: 12, dy: -7, anchor: 'start' },
  pillau: { dx: 12, dy: 10, anchor: 'start' },
  coppenbrugge: { dx: 0, dy: -12, anchor: 'middle' },
  amsterdam: { dx: -12, dy: 13, anchor: 'end' },
  zaandam: { dx: 7, dy: -11, anchor: 'start' },
  utrecht: { dx: 10, dy: 13, anchor: 'start' },
  london: { dx: -11, dy: 7, anchor: 'end' },
  vienna: { dx: 12, dy: 13, anchor: 'start' },
  rawa: { dx: 12, dy: -8, anchor: 'start' },
};

function shortCity(city: string): string {
  return city.replace(' и Дептфорд', '');
}

export default function RouteMap({
  stops,
  activeId,
  onSelect,
  className,
  labels = true,
}: RouteMapProps) {
  const reduce = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const points = stops
    .map((stop): { id: string; x: number; y: number } | null => {
      const point = CITY_POINTS[stop.coord as keyof typeof CITY_POINTS] as
        | { x: number; y: number }
        | undefined;
      return point ? { id: stop.id, x: point.x, y: point.y } : null;
    })
    .filter((point): point is { id: string; x: number; y: number } => point !== null);

  const routePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)},${point.y.toFixed(1)}`)
    .join('');

  const markers = stops.filter(
    (stop, index) => stops.findIndex((other) => other.coord === stop.coord) === index,
  );

  const activeCoord = stops.find((stop) => stop.id === activeId)?.coord;

  useEffect(() => {
    if (!activeId || !onSelect) return;
    const stop = stops.find((item) => item.id === activeId);
    const point = stop
      ? (CITY_POINTS[stop.coord as keyof typeof CITY_POINTS] as { x: number; y: number } | undefined)
      : undefined;
    const scroller = scrollerRef.current;
    if (!point || !scroller) return;
    const maxLeft = scroller.scrollWidth - scroller.clientWidth;
    if (maxLeft <= 0) return;
    const target = (point.x / MAP_WIDTH) * scroller.scrollWidth - scroller.clientWidth / 2;
    scroller.scrollTo({
      left: Math.max(0, Math.min(target, maxLeft)),
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [activeId, onSelect, reduce, stops]);

  return (
    <div ref={scrollerRef} className={cn('max-w-full overflow-x-auto no-scrollbar', className)}>
      <div className="min-w-[700px] sm:min-w-0">
        <svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          className="block h-auto w-full"
          role="img"
          aria-label="Схематическая карта Европы с маршрутом Великого посольства 1697–1698 годов"
        >
          <defs>
            <linearGradient id="map-sea" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#edf0e7" />
              <stop offset="100%" stopColor="#dfe5d9" />
            </linearGradient>
            <pattern id="map-hatch" width="7" height="7" patternUnits="userSpaceOnUse">
              <path d="M0 7L7 0" stroke="#c7c0ae" strokeWidth="0.35" opacity="0.28" />
            </pattern>
          </defs>

          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#map-sea)" />
          <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#map-hatch)" opacity="0.55" />

          <path d={LON_LINES} stroke="#b9c3b5" strokeWidth="0.55" opacity="0.55" fill="none" />
          <path d={LAT_LINES} stroke="#b9c3b5" strokeWidth="0.55" opacity="0.55" fill="none" />

          <path
            d={LAND_PATH}
            fill="#f1e8d7"
            stroke="#c9b99f"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />

          <g
            fill="#7b8a7d"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="8.5"
            letterSpacing="2.6"
            opacity="0.55"
            aria-hidden="true"
          >
            <text x="238" y="238" transform="rotate(-9 238 238)">
              СЕВЕРНОЕ МОРЕ
            </text>
            <text x="512" y="112" transform="rotate(-4 512 112)">
              БАЛТИЙСКОЕ МОРЕ
            </text>
            <text x="402" y="596">
              СРЕДИЗЕМНОЕ МОРЕ
            </text>
            <text x="92" y="452" transform="rotate(-90 92 452)">
              АТЛАНТИЧЕСКИЙ ОКЕАН
            </text>
          </g>

          <g transform="translate(58 70)" opacity="0.55" aria-hidden="true">
            <circle r="17" fill="none" stroke="#39342b" strokeWidth="0.6" />
            <path d="M0 -22L4 6L0 2L-4 6Z" fill="#6d1f2b" />
            <path d="M0 22L3 8L0 11L-3 8Z" fill="#39342b" opacity="0.55" />
            <text
              x="0"
              y="-27"
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="7"
              fill="#39342b"
            >
              N
            </text>
          </g>

          <path
            d={routePath}
            fill="none"
            stroke="#fbf7ee"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.8"
          />
          <motion.path
            d={routePath}
            fill="none"
            stroke="#6d1f2b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 2.4, ease: 'easeInOut' }}
          />

          {markers.map((marker, index) => {
            const point = CITY_POINTS[marker.coord as keyof typeof CITY_POINTS];
            if (!point) return null;

            const isActive = marker.coord === activeCoord;
            const offset = LABEL_OFFSETS[marker.coord] ?? { dx: 10, dy: 4, anchor: 'start' as const };
            const interactive = Boolean(onSelect);

            return (
              <g
                key={marker.coord}
                className={interactive ? 'map-city' : undefined}
                role={interactive ? 'button' : undefined}
                tabIndex={interactive ? 0 : undefined}
                aria-label={
                  interactive
                    ? `${marker.city}, ${marker.date}. Показать сведения об остановке`
                    : undefined
                }
                aria-pressed={interactive ? isActive : undefined}
                onClick={interactive ? () => onSelect?.(marker.id) : undefined}
                onKeyDown={
                  interactive
                    ? (event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          onSelect?.(marker.id);
                        }
                      }
                    : undefined
                }
              >
                <circle cx={point.x} cy={point.y} r="17" fill="transparent" />
                {isActive && !reduce ? (
                  <motion.circle
                    cx={point.x}
                    cy={point.y}
                    fill="none"
                    stroke="#6d1f2b"
                    strokeWidth="0.9"
                    initial={{ r: 8, opacity: 0.5 }}
                    animate={{ r: 19, opacity: 0 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                  />
                ) : null}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isActive ? 8.5 : 7}
                  fill={isActive ? '#6d1f2b' : '#fbf7ee'}
                  stroke="#6d1f2b"
                  strokeWidth={isActive ? 1.4 : 1.2}
                />
                <text
                  x={point.x}
                  y={point.y + 2.6}
                  textAnchor="middle"
                  fontFamily="'IBM Plex Mono', monospace"
                  fontSize="6.4"
                  fontWeight="500"
                  fill={isActive ? '#fbf7ee' : '#6d1f2b'}
                  style={{ pointerEvents: 'none' }}
                >
                  {index + 1}
                </text>

                {labels ? (
                  <text
                    x={point.x + offset.dx}
                    y={point.y + offset.dy}
                    textAnchor={offset.anchor}
                    fontFamily="'Inter', sans-serif"
                    fontSize="11.5"
                    fontWeight="600"
                    fill={isActive ? '#6d1f2b' : '#39342b'}
                    stroke="#f4eee2"
                    strokeWidth="3.2"
                    paintOrder="stroke"
                    className="map-label"
                    style={{ pointerEvents: 'none' }}
                  >
                    {shortCity(marker.city)}
                  </text>
                ) : null}
              </g>
            );
          })}

          <g
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="7"
            letterSpacing="1.4"
            fill="#6f6555"
            opacity="0.7"
            aria-hidden="true"
          >
            <text x="26" y="630">СХЕМА МАРШРУТА · 1697–1698</text>
            <text x="974" y="630" textAnchor="end">
              НЕ ДЛЯ НАВИГАЦИИ
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

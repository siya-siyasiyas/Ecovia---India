import { useCallback, useEffect, useState } from 'react';
import { Compass as CompassIcon } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export function computeBearingDeg(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const dLambda = toRad(lng2 - lng1);

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const theta = toDeg(Math.atan2(y, x));
  return Math.round((theta + 360) % 360) % 360;
}

export function bearingToCardinal(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return dirs[idx];
}

interface CompassWidgetProps {
  variant?: 'overlay' | 'card';
  /** True-north bearing in degrees (0–359) pointing toward target resource centre */
  targetBearingDeg?: number | null;
  targetName?: string;
  targetDistanceLabel?: string;
  compact?: boolean;
}

type OrientationPermissionAPI = {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

export function CompassWidget({
  variant = 'overlay',
  targetBearingDeg = null,
  targetName,
  targetDistanceLabel,
  compact = false,
}: CompassWidgetProps) {
  const { t } = useLanguage();
  const [sensorActive, setSensorActive] = useState(false);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [sensorFailed, setSensorFailed] = useState(false);

  const handleOrientation = useCallback((event: DeviceOrientationEvent) => {
    const webkitHeading = (event as DeviceOrientationEvent & { webkitCompassHeading?: number })
      .webkitCompassHeading;
    if (typeof webkitHeading === 'number' && Number.isFinite(webkitHeading)) {
      setDeviceHeading((webkitHeading + 360) % 360);
      return;
    }
    if (typeof event.alpha === 'number' && Number.isFinite(event.alpha)) {
      // Standard alpha rotates counter-clockwise from North
      setDeviceHeading((360 - event.alpha) % 360);
    }
  }, []);

  useEffect(() => {
    if (!sensorActive) return;
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setSensorFailed(true);
      setSensorActive(false);
      return;
    }

    const evtName =
      'ondeviceorientationabsolute' in window
        ? 'deviceorientationabsolute'
        : 'deviceorientation';

    window.addEventListener(evtName, handleOrientation as EventListener, true);
    return () => {
      window.removeEventListener(evtName, handleOrientation as EventListener, true);
    };
  }, [sensorActive, handleOrientation]);

  const toggleSensor = async () => {
    if (sensorActive) {
      setSensorActive(false);
      setDeviceHeading(null);
      return;
    }
    setSensorFailed(false);
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setSensorFailed(true);
      return;
    }

    const api = DeviceOrientationEvent as unknown as OrientationPermissionAPI;
    if (typeof api.requestPermission === 'function') {
      try {
        const res = await api.requestPermission();
        if (res === 'granted') {
          setSensorActive(true);
        } else {
          setSensorFailed(true);
        }
      } catch {
        setSensorFailed(true);
      }
      return;
    }

    setSensorActive(true);
  };

  // Rose rotates counter to device heading when live sensor is on; static North-up otherwise
  const roseRotation =
    sensorActive && deviceHeading !== null ? -deviceHeading : 0;

  // Bearing arrow angle relative to compass rose frame
  const hasBearing =
    typeof targetBearingDeg === 'number' && Number.isFinite(targetBearingDeg);
  const needleRotation = hasBearing
    ? sensorActive && deviceHeading !== null
      ? (targetBearingDeg - deviceHeading + 360) % 360
      : targetBearingDeg
    : 0;

  const cardinalLabel = hasBearing ? bearingToCardinal(targetBearingDeg) : '';

  const sizePx = variant === 'overlay' ? (compact ? 64 : 74) : 76;

  const svgDial = (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 84 84"
      aria-label={t.compass.label}
      className="shrink-0 select-none"
    >
      {/* Outer hairline ring */}
      <circle
        cx="42"
        cy="42"
        r="38"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
      />
      <circle
        cx="42"
        cy="42"
        r="32"
        fill="none"
        stroke="var(--border-hairline)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Rotating compass rose (N / E / S / W) */}
      <g
        transform={`rotate(${roseRotation.toFixed(1)} 42 42)`}
        style={{ transition: sensorActive ? 'transform 120ms linear' : 'none' }}
      >
        {/* Tick marks */}
        <line x1="42" y1="7" x2="42" y2="12" stroke="#C05633" strokeWidth="2" />
        <line x1="42" y1="72" x2="42" y2="77" stroke="var(--ink-muted)" strokeWidth="1.2" />
        <line x1="7" y1="42" x2="12" y2="42" stroke="var(--ink-muted)" strokeWidth="1.2" />
        <line x1="72" y1="42" x2="77" y2="42" stroke="var(--ink-muted)" strokeWidth="1.2" />

        {/* Subtle intercardinal ticks */}
        <line x1="17" y1="17" x2="20" y2="20" stroke="var(--border-strong)" strokeWidth="1" />
        <line x1="67" y1="17" x2="64" y2="20" stroke="var(--border-strong)" strokeWidth="1" />
        <line x1="17" y1="67" x2="20" y2="64" stroke="var(--border-strong)" strokeWidth="1" />
        <line x1="67" y1="67" x2="64" y2="64" stroke="var(--border-strong)" strokeWidth="1" />

        {/* North / South classic cartographic pointer when no target bearing */}
        {!hasBearing && (
          <>
            <polygon points="42,24 47,42 37,42" fill="#C05633" />
            <polygon points="42,60 47,42 37,42" fill="var(--forest)" opacity="0.55" />
          </>
        )}

        {/* Cardinal labels */}
        <text
          x="42"
          y="21"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#C05633"
          fontFamily="IBM Plex Mono, monospace"
        >
          {t.compass.cardinals.n}
        </text>
        <text
          x="42"
          y="69"
          textAnchor="middle"
          fontSize="8"
          fontWeight="600"
          fill="var(--ink-secondary)"
          fontFamily="IBM Plex Mono, monospace"
        >
          {t.compass.cardinals.s}
        </text>
        <text
          x="65"
          y="45"
          textAnchor="middle"
          fontSize="8"
          fontWeight="600"
          fill="var(--ink-secondary)"
          fontFamily="IBM Plex Mono, monospace"
        >
          {t.compass.cardinals.e}
        </text>
        <text
          x="19"
          y="45"
          textAnchor="middle"
          fontSize="8"
          fontWeight="600"
          fill="var(--ink-secondary)"
          fontFamily="IBM Plex Mono, monospace"
        >
          {t.compass.cardinals.w}
        </text>
      </g>

      {/* Target bearing arrow (terracotta) pointing toward selected resource centre */}
      {hasBearing && (
        <g
          transform={`rotate(${needleRotation.toFixed(1)} 42 42)`}
          style={{ transition: 'transform 220ms ease-out' }}
        >
          <line x1="42" y1="54" x2="42" y2="23" stroke="#C05633" strokeWidth="2.5" />
          <polygon points="42,16 47.5,27 36.5,27" fill="#C05633" />
          <circle cx="42" cy="54" r="3" fill="var(--forest)" />
        </g>
      )}

      {/* Center pivot */}
      <circle
        cx="42"
        cy="42"
        r="3"
        fill="var(--bg-elevated)"
        stroke="var(--ink)"
        strokeWidth="1.25"
      />
    </svg>
  );

  if (variant === 'overlay') {
    return (
      <div
        className={`flex flex-col items-center border border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--bg-elevated)_95%,transparent)] rounded-[2px] ${
          compact ? 'p-1.5 gap-1' : 'p-2 gap-1.5'
        }`}
      >
        {svgDial}
        <div className="flex flex-col items-center leading-tight">
          {hasBearing ? (
            <span className="font-mono-tech text-[10px] font-semibold text-[#C05633] tabular-nums whitespace-nowrap">
              {cardinalLabel} · {targetBearingDeg}°
            </span>
          ) : (
            <button
              type="button"
              onClick={toggleSensor}
              title={sensorFailed ? t.compass.headingUnavailable : t.compass.enableDeviceHeading}
              className={`font-mono-tech text-[9px] uppercase tracking-[0.04em] px-1.5 py-0.5 rounded-[2px] border cursor-pointer whitespace-nowrap transition-colors ${
                sensorActive
                  ? 'border-[var(--forest)] bg-[var(--forest)] text-[#F3F0E7]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {sensorActive
                ? t.compass.liveHeadingActive
                : sensorFailed
                ? t.compass.northUp
                : t.compass.enableDeviceHeading}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] rounded-[2px] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3.5 min-w-0">
        {svgDial}
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
              <CompassIcon className="w-3 h-3 text-[#C05633]" aria-hidden="true" />
              {t.compass.label} · {t.compass.bearingLabel}
            </span>
            {hasBearing && (
              <span className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded-[2px] bg-[#C05633] text-[#FAF8F2] tabular-nums whitespace-nowrap">
                {cardinalLabel} · {targetBearingDeg}°
              </span>
            )}
          </div>

          {hasBearing && targetName ? (
            <div className="text-xs text-[var(--ink)] leading-snug">
              <span className="text-[var(--ink-muted)] mr-1">{t.compass.targetPrefix}</span>
              <strong className="font-display font-bold">{targetName}</strong>
              {targetDistanceLabel ? (
                <span className="font-mono-tech text-[11px] text-[var(--ink-secondary)] ml-2 tabular-nums">
                  ({targetDistanceLabel})
                </span>
              ) : null}
            </div>
          ) : (
            <div className="text-xs text-[var(--ink-secondary)]">
              {t.compass.selectHint}
            </div>
          )}

          <div className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
            {sensorActive && deviceHeading !== null
              ? `${t.compass.liveHeadingActive} (${Math.round(deviceHeading)}°)`
              : sensorFailed
              ? t.compass.headingUnavailable
              : t.compass.northUp}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleSensor}
        className={`self-start sm:self-center h-8 px-3 border rounded-[2px] font-mono-tech text-[10.5px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
          sensorActive
            ? 'border-[var(--forest)] bg-[var(--forest)] text-[#F3F0E7]'
            : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] hover:bg-[var(--bg-subtle)]'
        }`}
      >
        {sensorActive ? t.compass.liveHeadingActive : t.compass.enableDeviceHeading}
      </button>
    </div>
  );
}

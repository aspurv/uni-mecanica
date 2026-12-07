import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  type ScheduleData,
  TIME_SLOTS,
  DAYS,
  DEFAULT_COURSES,
  formatCourseString,
  getStoredSchedule,
  getStoredMeetingLinks,
  isValidHttpUrl,
  getWeekInfo,
  STORAGE_KEY,
  WEEK_OFFSET_KEY,
  FILTER_KEY,
  MEETING_LINKS_KEY,
} from '../types/schedule';
import { downloadICS, generateGoogleCalendarUrl } from '../utils/calendarExport';

export type ViewMode = 'week' | 'agenda';

interface CourseStyle {
  bg: string;
  border: string;
  text: string;
  dot: string;
}

interface ScheduleTableProps {
  role?: 'usuario' | 'administrador';
}

export default function ScheduleTable({ role = 'usuario' }: ScheduleTableProps) {
  // Estado principal
  const [scheduleData, setScheduleData] = useState<ScheduleData>(() => getStoredSchedule());

  const [weekOffset, setWeekOffset] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(WEEK_OFFSET_KEY);
      if (stored) return parseInt(stored, 10);
    }
    return 0;
  });

  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [filterCourse, setFilterCourse] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(FILTER_KEY) || 'Todos';
    }
    return 'Todos';
  });

  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [currentDayIdx, setCurrentDayIdx] = useState<number>(-1);
  const [currentHourStr, setCurrentHourStr] = useState<string>('');
  const [activeCourseNow, setActiveCourseNow] = useState<string | null>(null);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [meetingLinks, setMeetingLinks] = useState<Record<string, string>>(() => getStoredMeetingLinks());
  const [linkInput, setLinkInput] = useState('');
  const [linkError, setLinkError] = useState('');
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const canEditLinks = role === 'usuario' || role === 'administrador';

  // Week info derivado
  const weekInfo = useMemo(() => getWeekInfo(weekOffset), [weekOffset]);

  // Persistencia
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scheduleData));
  }, [scheduleData]);

  useEffect(() => {
    localStorage.setItem(WEEK_OFFSET_KEY, String(weekOffset));
  }, [weekOffset]);

  useEffect(() => {
    localStorage.setItem(FILTER_KEY, filterCourse);
  }, [filterCourse]);

  useEffect(() => {
    localStorage.setItem(MEETING_LINKS_KEY, JSON.stringify(meetingLinks));
  }, [meetingLinks]);

  useEffect(() => {
    if (!selectedCourse) {
      setLinkInput('');
      setLinkError('');
      return;
    }
    const code = selectedCourse.split(' ')[0];
    setLinkInput(meetingLinks[code] || '');
    setLinkError('');
  }, [selectedCourse, meetingLinks]);

  // Detectar hora actual y día
  useEffect(() => {
    const updateCurrentTime = () => {
      const now = new Date();
      const day = now.getDay();
      const mappedDay = day === 0 ? 7 : day;
      setCurrentDayIdx(mappedDay);

      const hour = now.getHours();
      const pad = (n: number) => n.toString().padStart(2, '0');
      const slot = `${pad(hour)}-${pad(hour + 1)}`;
      setCurrentHourStr(slot);

      // Buscar clase actual solo en semana actual
      if (weekOffset === 0) {
        const row = scheduleData.slots.find(
          s => s.startTime === `${pad(hour)}:00` && s.day === mappedDay && s.course
        );
        setActiveCourseNow(row?.course ? formatCourseString(row.course) : null);
      } else {
        setActiveCourseNow(null);
      }
    };

    updateCurrentTime();
    const interval = setInterval(updateCurrentTime, 60000);
    return () => clearInterval(interval);
  }, [weekOffset, scheduleData.slots]);

  // Cerrar menú de exportación al hacer clic fuera o pulsar Escape
  useEffect(() => {
    if (!showExportMenu) return;
    const handleOutside = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setShowExportMenu(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowExportMenu(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [showExportMenu]);

  // Navegación de semana
  const goToWeek = useCallback((offset: number) => {
    setWeekOffset(offset);
  }, []);

  const goToToday = useCallback(() => {
    setWeekOffset(0);
  }, []);

  // Estilos por curso
  const getCourseStyle = useCallback((courseCode: string): CourseStyle => {
    if (courseCode.includes('MC510')) {
      return { bg: 'rgba(0, 113, 227, 0.15)', border: 'rgba(0, 113, 227, 0.35)', text: '#2997ff', dot: '#2997ff' };
    }
    if (courseCode.includes('MC520')) {
      return { bg: 'rgba(175, 82, 222, 0.15)', border: 'rgba(175, 82, 222, 0.35)', text: '#bf5af2', dot: '#bf5af2' };
    }
    if (courseCode.includes('MC500')) {
      return { bg: 'rgba(48, 209, 88, 0.15)', border: 'rgba(48, 209, 88, 0.35)', text: '#30d158', dot: '#30d158' };
    }
    return { bg: 'rgba(255, 255, 255, 0.08)', border: 'rgba(255, 255, 255, 0.12)', text: '#f5f5f7', dot: '#86868b' };
  }, []);

  const getCourseStyleFromCourse = useCallback((course: { code: string; color: string }): CourseStyle => {
    return {
      bg: `${course.color}22`, // 15% opacity
      border: `${course.color}59`, // 35% opacity
      text: course.color,
      dot: course.color,
    };
  }, []);

  // Cursos disponibles para filtro y horas totales
  const availableCourses = useMemo(() => {
    const codes = new Set<string>();
    scheduleData.slots.forEach(slot => {
      if (slot.course) codes.add(slot.course.code);
    });
    return ['Todos', ...Array.from(codes).sort()];
  }, [scheduleData.slots]);

  const totalHours = useMemo(
    () => scheduleData.slots.filter(s => s.course).length,
    [scheduleData.slots]
  );

  const handleSaveMeetingLink = (courseCode: string) => {
    const trimmed = linkInput.trim();
    if (!trimmed) {
      setMeetingLinks((prev) => {
        const next = { ...prev };
        delete next[courseCode];
        return next;
      });
      setLinkError('');
      return;
    }
    if (!isValidHttpUrl(trimmed)) {
      setLinkError('Ingresa una URL válida que empiece con https:// o http://');
      return;
    }
    setMeetingLinks((prev) => ({ ...prev, [courseCode]: trimmed }));
    setLinkError('');
  };

  // Datos organizados por slot de tiempo para vista semana
  const weekTableData = useMemo(() => {
    return TIME_SLOTS.map(timeSlot => {
      const [start] = timeSlot.split('-');
      const slotsForTime = scheduleData.slots.filter(s => s.startTime === `${start}:00`);
      const row: (string | null)[] = [timeSlot];

      DAYS.forEach((_, dayIdx) => {
        const slot = slotsForTime.find(s => s.day === dayIdx + 1);
        row.push(slot?.course ? formatCourseString(slot.course) : null);
      });

      return row;
    });
  }, [scheduleData.slots]);

  // Datos para vista agenda
  const agendaItems = useMemo(() => {
    return scheduleData.slots
      .filter(s => s.course && (filterCourse === 'Todos' || s.course.code === filterCourse))
      .sort((a, b) => a.day - b.day || a.startTime.localeCompare(b.startTime))
      .map(slot => ({
        day: DAYS[slot.day - 1],
        time: `${slot.startTime.slice(0,5)} - ${slot.endTime.slice(0,5)}`,
        course: slot.course!,
        isToday: weekOffset === 0 && slot.day === currentDayIdx,
        isCurrent: weekOffset === 0 && slot.startTime === `${currentHourStr.split('-')[0]}:00` && slot.day === currentDayIdx,
      }));
  }, [scheduleData.slots, weekOffset, currentDayIdx, currentHourStr]);

  // Manejo de exportación
  const handleExportICS = () => {
    downloadICS(scheduleData, weekOffset);
    setShowExportMenu(false);
  };

  const handleExportGoogle = () => {
    window.open(generateGoogleCalendarUrl(scheduleData, weekOffset), '_blank');
    setShowExportMenu(false);
  };

  // Renderizado condicional según vista
  if (viewMode === 'agenda') {
    return (
      <div className="apple-schedule-container">
        {renderHeader()}
        {renderFilterBar()}
        {selectedCourse && renderCourseDetail()}
        <div className="agenda-view">
          {renderAgendaList()}
        </div>
        {renderStyles()}
      </div>
    );
  }

  return (
    <div className="apple-schedule-container">
      {renderHeader()}
      {renderFilterBar()}
      {selectedCourse && renderCourseDetail()}
      <div className="table-wrapper-apple">
        <table className="apple-schedule-table">
          <thead>
            <tr>
              <th className="th-hour">Hora</th>
              {DAYS.map((dia, idx) => (
                <th key={idx} className={idx + 1 === currentDayIdx && weekOffset === 0 ? 'th-today' : ''}>
                  {dia}
                  {idx + 1 === currentDayIdx && weekOffset === 0 && <span className="today-badge">Hoy</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weekTableData.map((row, rIdx) => {
              const hour = row[0];
              const isCurrentHour = hour === currentHourStr && weekOffset === 0;
              const days = row.slice(1);
              const hasCourses = days.some(Boolean);

              return (
                <tr key={rIdx} className={`${isCurrentHour ? 'tr-current-hour' : ''} ${!hasCourses ? 'tr-empty-row' : ''}`}>
                  <td className={`td-hour ${isCurrentHour ? 'td-hour-current' : ''}`}>
                    {hour}
                  </td>
                  {days.map((cell, cIdx) => {
                    const dayNumber = cIdx + 1;
                    const isTodayCell = dayNumber === currentDayIdx && weekOffset === 0;

                    if (!cell) {
                      return <td key={cIdx} className={`td-empty ${isTodayCell ? 'td-today-col' : ''}`} />;
                    }

                    const isDimmed = filterCourse !== 'Todos' && !cell.includes(filterCourse);
                    const style = getCourseStyle(cell);

                    return (
                      <td key={cIdx} data-day={DAYS[cIdx]} className={`td-cell ${isTodayCell ? 'td-today-col' : ''}`}>
                        <div
                          className={`apple-course-chip ${isDimmed ? 'dimmed' : ''}`}
                          style={{
                            backgroundColor: style.bg,
                            borderColor: style.border,
                            color: style.text,
                          }}
                          onClick={() => setSelectedCourse(cell)}
                        >
                          <span className="chip-dot" style={{ backgroundColor: style.dot }}></span>
                          <span className="chip-text">{cell}</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {renderStyles()}
    </div>
  );

  // --- Sub-componentes de renderizado ---

  function renderHeader() {
    const weekLabel = weekInfo.isCurrentWeek
      ? 'Esta semana'
      : `${weekInfo.startDate.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })} - ${weekInfo.endDate.toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' })}`;

    return (
      <div className="schedule-headline-block">
        <div>
          <span className="apple-category">Planificación Académica 2026</span>
          <h1 className="schedule-main-title">Horario Oficial de Asignaturas</h1>
          <p className="schedule-desc">Facultad de Ingeniería Mecánica · Ciclo 2024-II / Definitivo</p>
        </div>
        <div className="apple-header-actions">
          <div className="week-navigator">
            <button className="nav-btn" onClick={() => goToWeek(weekOffset - 1)} aria-label="Semana anterior">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="week-label">{weekLabel}</span>
            <button className="nav-btn" onClick={() => goToWeek(weekOffset + 1)} aria-label="Semana siguiente">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
          {!weekInfo.isCurrentWeek && (
            <button className="today-btn" onClick={goToToday}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
              Hoy
            </button>
          )}
          <div className="view-selector">
            <button className={`view-btn ${viewMode === 'week' ? 'active' : ''}`} onClick={() => setViewMode('week')} aria-label="Vista semana">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
            </button>
            <button className={`view-btn ${viewMode === 'agenda' ? 'active' : ''}`} onClick={() => setViewMode('agenda')} aria-label="Vista agenda">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="9" y1="18" x2="9" y2="6" /><line x1="15" y1="18" x2="15" y2="6" /><line x1="21" y1="18" x2="21" y2="6" /><line x1="3" y1="18" x2="3" y2="6" /></svg>
            </button>
          </div>
          <div className="export-menu" ref={exportMenuRef}>
            <button className="export-btn" onClick={() => setShowExportMenu(!showExportMenu)} aria-label="Exportar horario">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
            </button>
            {showExportMenu && (
              <div className="export-dropdown">
                <button className="export-item" onClick={handleExportICS}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                  Descargar .ics (Apple Calendar, Outlook)
                </button>
                <button className="export-item" onClick={handleExportGoogle}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                  Abrir en Google Calendar
                </button>
              </div>
            )}
          </div>
          <div className="apple-badges-row">
            {activeCourseNow ? (
              <span className="apple-status-pill live-pill">
                <span className="live-dot" /> EN CURSO AHORA: {activeCourseNow.split(' ')[0]}
              </span>
            ) : (
              <span className="apple-status-pill neutral">Sin clase en este momento</span>
            )}
            <span className="apple-status-pill green">● Definitivo</span>
            <span className="apple-status-pill neutral">{totalHours} hrs / sem</span>
          </div>
        </div>
      </div>
    );
  }

  function renderFilterBar() {
    return (
      <div className="filter-bar">
        <span className="filter-label">Filtrar asignatura:</span>
        <div className="filter-pills">
          {availableCourses.map((c) => (
            <button
              key={c}
              className={`filter-btn ${filterCourse === c ? 'active' : ''}`}
              onClick={() => setFilterCourse(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    );
  }

  function renderCourseDetail() {
    if (!selectedCourse) return null;
    const courseCode = selectedCourse.split(' ')[0];
    const courseDef = DEFAULT_COURSES.find(c => c.code === courseCode);
    const style = courseDef ? getCourseStyleFromCourse(courseDef) : getCourseStyle(selectedCourse);
    const savedLink = meetingLinks[courseCode] || courseDef?.meetingUrl;

    return (
      <div className="course-detail-callout">
        <div className="detail-main-row">
          <div className="detail-left">
            <span className="detail-pill" style={{ color: style.text, borderColor: style.border, background: style.bg }}>
              {courseCode}
            </span>
            <div>
              <h4 className="detail-title">{selectedCourse}</h4>
              <p className="detail-meta">
                {courseDef ? `${courseDef.modality} ${courseDef.type === 'T' ? 'Teórico' : courseDef.type === 'P' ? 'Práctico' : 'Laboratorio'}` : 'Modalidad Virtual Teórico'} · FIM UNI
                {courseDef?.professor && ` · ${courseDef.professor}`}
              </p>
            </div>
          </div>
          <div className="detail-actions">
            {savedLink && isValidHttpUrl(savedLink) ? (
              <a
                href={savedLink}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-primary-mini-btn"
              >
                Ir a la reunión
              </a>
            ) : (
              <span className="no-link-hint">Sin enlace de reunión</span>
            )}
            <a
              href={generateGoogleCalendarUrl(scheduleData, weekOffset, courseCode, savedLink)}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-secondary-mini-btn"
            >
              Agregar a Google Calendar
            </a>
            <button className="apple-close-btn" onClick={() => setSelectedCourse(null)} aria-label="Cerrar">
              Cerrar
            </button>
          </div>
        </div>

        {canEditLinks && (
          <div className="meeting-link-editor">
            <input
              type="url"
              className="meeting-link-input"
              value={linkInput}
              onChange={(e) => {
                setLinkInput(e.target.value);
                if (linkError) setLinkError('');
              }}
              placeholder="Pegar enlace de reunión (Zoom, Meet, Teams)..."
              aria-label="Enlace de reunión"
            />
            <button
              type="button"
              className="apple-secondary-mini-btn"
              onClick={() => handleSaveMeetingLink(courseCode)}
            >
              {linkInput.trim() ? 'Guardar enlace' : 'Quitar enlace'}
            </button>
            {linkError && <span className="link-error-text">{linkError}</span>}
          </div>
        )}
      </div>
    );
  }

  function renderAgendaList() {
    if (agendaItems.length === 0) {
      return (
        <div className="agenda-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
          <p>No hay clases programadas para esta semana</p>
        </div>
      );
    }

    // Agrupar por día
    const grouped = agendaItems.reduce((acc, item) => {
      if (!acc[item.day]) acc[item.day] = [];
      acc[item.day].push(item);
      return acc;
    }, {} as Record<string, typeof agendaItems>);

    return (
      <div className="agenda-list">
        {DAYS.map(day => {
          const items = grouped[day];
          if (!items || items.length === 0) return null;

          return (
            <div key={day} className="agenda-day-group">
              <div className="agenda-day-header">
                <span className="agenda-day-name">{day}</span>
                <span className="agenda-day-count">{items.length} clase{items.length > 1 ? 's' : ''}</span>
              </div>
              <div className="agenda-items">
                {items.map((item, idx) => (
                  <div
                    key={`${day}-${idx}`}
                    className={`agenda-item ${item.isCurrent ? 'current' : ''} ${item.isToday ? 'today' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedCourse(formatCourseString(item.course))}
                  >
                    <div className="agenda-time">
                      <time>{item.time}</time>
                      {item.isCurrent && <span className="live-indicator" aria-label="En curso ahora">EN VIVO</span>}
                    </div>
                    <div className="agenda-course" style={{ borderColor: item.course.color }}>
                      <span className="course-code">{item.course.code}</span>
                      <span className="course-name">{item.course.name}</span>
                      <span className="course-meta">
                        {item.course.modality} · {item.course.type === 'T' ? 'Teórico' : item.course.type === 'P' ? 'Práctico' : 'Lab'}
                        {item.course.professor && ` · ${item.course.professor}`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  function renderStyles() {
    return (
      <style>{`
        .apple-schedule-container {
          display: flex;
          flex-direction: column;
          gap: 20px;
          animation: appleFadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes appleFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Header Actions */
        .schedule-headline-block {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          flex-wrap: wrap;
          gap: 16px;
        }

        .apple-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .apple-category {
          font-size: 12px;
          font-weight: 600;
          color: #2997ff;
          letter-spacing: -0.01em;
          text-transform: uppercase;
        }

        .schedule-main-title {
          font-size: 32px;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: #f5f5f7;
          margin: 6px 0 4px;
        }

        .schedule-desc {
          font-size: 13.5px;
          color: #86868b;
        }

        /* Week Navigator */
        .week-navigator {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(22, 22, 23, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 980px;
          padding: 6px 10px;
        }

        .nav-btn {
          background: none;
          border: none;
          color: #86868b;
          cursor: pointer;
          padding: 6px 8px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .nav-btn:hover {
          color: #f5f5f7;
          background: rgba(255, 255, 255, 0.1);
        }

        .nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .week-label {
          font-size: 13px;
          font-weight: 500;
          color: #f5f5f7;
          white-space: nowrap;
          min-width: 180px;
          text-align: center;
        }

        .today-btn {
          background: rgba(0, 113, 227, 0.15);
          border: 1px solid rgba(0, 113, 227, 0.3);
          color: #2997ff;
          font-size: 12px;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 980px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .today-btn:hover {
          background: rgba(0, 113, 227, 0.25);
        }

        /* View Selector */
        .view-selector {
          display: flex;
          background: rgba(22, 22, 23, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 980px;
          padding: 4px;
        }

        .view-btn {
          background: none;
          border: none;
          color: #86868b;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 980px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .view-btn:hover {
          color: #f5f5f7;
        }

        .view-btn.active {
          background: #0071e3;
          color: #fff;
        }

        /* Export Menu */
        .export-menu {
          position: relative;
        }

        .export-btn {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #86868b;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 980px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .export-btn:hover {
          color: #f5f5f7;
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .export-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: rgba(22, 22, 23, 0.95);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          padding: 6px;
          min-width: 260px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
          z-index: 100;
          animation: dropdownIn 0.15s ease;
        }

        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .export-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: none;
          border: none;
          color: #f5f5f7;
          font-size: 13px;
          text-align: left;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.15s;
        }

        .export-item:hover {
          background: rgba(255, 255, 255, 0.08);
        }

        /* Badges Row */
        .apple-badges-row {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }

        .apple-status-pill {
          font-size: 12px;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 980px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }

        .apple-status-pill.green {
          background: rgba(48, 209, 88, 0.14);
          color: #30d158;
          border: 1px solid rgba(48, 209, 88, 0.3);
        }

        .apple-status-pill.neutral {
          background: rgba(255, 255, 255, 0.08);
          color: #d1d1d6;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .live-pill {
          background: rgba(0, 113, 227, 0.2);
          border: 1px solid #0071e3;
          color: #2997ff;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .live-dot {
          width: 7px;
          height: 7px;
          background: #30d158;
          border-radius: 50%;
          box-shadow: 0 0 10px #30d158;
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.85); }
        }

        /* Filter Pills */
        .filter-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .filter-label {
          font-size: 12px;
          color: #86868b;
          font-weight: 500;
        }

        .filter-pills {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .filter-btn {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #86868b;
          font-size: 12px;
          padding: 5px 14px;
          border-radius: 980px;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .filter-btn:hover {
          color: #f5f5f7;
          background: rgba(255, 255, 255, 0.12);
        }

        .filter-btn.active {
          background: #0071e3;
          color: #ffffff;
          border-color: #0071e3;
          font-weight: 500;
        }

        /* Detail Callout */
        .course-detail-callout {
          background: rgba(22, 22, 23, 0.85);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 18px;
          padding: 16px 22px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.5);
          animation: slideDown 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .detail-main-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .apple-primary-mini-btn,
        .apple-secondary-mini-btn {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 980px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-secondary-mini-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #f5f5f7;
          padding: 7px 14px;
        }

        .apple-secondary-mini-btn:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .no-link-hint {
          font-size: 12px;
          color: #86868b;
          padding: 0 4px;
        }

        .meeting-link-editor {
          display: flex;
          align-items: center;
          gap: 10px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          flex-wrap: wrap;
        }

        .meeting-link-input {
          flex: 1;
          min-width: 220px;
          height: 36px;
          background: rgba(0, 0, 0, 0.45);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 980px;
          padding: 0 14px;
          color: #f5f5f7;
          font-size: 12.5px;
          font-family: inherit;
        }

        .meeting-link-input:focus {
          border-color: #0071e3;
          outline: none;
          box-shadow: 0 0 0 3px rgba(0, 113, 227, 0.25);
        }

        .link-error-text {
          width: 100%;
          font-size: 11.5px;
          color: #ff453a;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .detail-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .detail-pill {
          padding: 6px 12px;
          border-radius: 980px;
          font-size: 13px;
          font-weight: 600;
        }

        .detail-title {
          font-size: 15px;
          font-weight: 600;
          color: #f5f5f7;
        }

        .detail-meta {
          font-size: 12px;
          color: #86868b;
          margin-top: 2px;
        }

        .detail-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .apple-primary-mini-btn {
          background: #0071e3;
          color: #fff;
          border: none;
          padding: 7px 16px;
          border-radius: 980px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-primary-mini-btn:hover {
          background: #0077ed;
          box-shadow: 0 4px 14px rgba(0, 113, 227, 0.35);
        }

        .apple-close-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #d1d1d6;
          border-radius: 980px;
          padding: 6px 14px;
          font-size: 12px;
          cursor: pointer;
          transition: background-color 0.3s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-close-btn:hover {
          background: rgba(255, 255, 255, 0.18);
          color: #fff;
        }

        /* Table - Vista Semana */
        .table-wrapper-apple {
          background: rgba(22, 22, 23, 0.65);
          backdrop-filter: blur(30px) saturate(180%);
          -webkit-backdrop-filter: blur(30px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          overflow-x: auto;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .apple-schedule-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12.5px;
        }

        .apple-schedule-table th {
          background: rgba(30, 30, 32, 0.7);
          padding: 14px 12px;
          font-weight: 600;
          color: #a1a1a6;
          text-align: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          border-right: 1px solid rgba(255, 255, 255, 0.04);
        }

        .th-today {
          background: rgba(0, 113, 227, 0.14) !important;
          color: #2997ff !important;
        }

        .today-badge {
          display: block;
          font-size: 10px;
          font-weight: 500;
          color: #2997ff;
          margin-top: 2px;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }

        .th-hour {
          width: 90px;
        }

        .apple-schedule-table td {
          padding: 8px 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          border-right: 1px solid rgba(255, 255, 255, 0.04);
          height: 48px;
        }

        .td-today-col {
          background: rgba(0, 113, 227, 0.03);
        }

        .tr-current-hour {
          background: rgba(255, 255, 255, 0.02);
        }

        .td-hour {
          font-weight: 500;
          color: #86868b;
          text-align: center;
          background: rgba(0, 0, 0, 0.2);
          font-variant-numeric: tabular-nums;
        }

        .td-hour-current {
          color: #2997ff;
          font-weight: 600;
          background: rgba(0, 113, 227, 0.12);
        }

        .td-empty {
          background: transparent;
        }

        .apple-course-chip {
          border: 1px solid transparent;
          border-radius: 10px;
          padding: 8px 10px;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .apple-course-chip:hover {
          filter: brightness(1.16);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
        }

        .apple-course-chip:active {
          transform: scale(0.98);
        }

        .apple-course-chip.dimmed {
          opacity: 0.15;
          filter: grayscale(80%);
        }

        .chip-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .chip-text {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* ===== VISTA AGENDA ===== */
        .agenda-view {
          background: rgba(22, 22, 23, 0.65);
          backdrop-filter: blur(30px) saturate(180%);
          -webkit-backdrop-filter: blur(30px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .agenda-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          text-align: center;
          color: #86868b;
        }

        .agenda-empty svg {
          margin-bottom: 16px;
          opacity: 0.5;
        }

        .agenda-empty p {
          font-size: 15px;
        }

        .agenda-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .agenda-day-group {
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          padding-bottom: 20px;
        }

        .agenda-day-group:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .agenda-day-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }

        .agenda-day-name {
          font-size: 14px;
          font-weight: 600;
          color: #f5f5f7;
          text-transform: capitalize;
        }

        .agenda-day-count {
          font-size: 12px;
          color: #86868b;
          background: rgba(255, 255, 255, 0.06);
          padding: 2px 8px;
          border-radius: 980px;
        }

        .agenda-items {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .agenda-item {
          display: flex;
          gap: 16px;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
          transition: all 0.2s;
        }

        .agenda-item:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.12);
        }

        .agenda-item.today {
          border-color: rgba(0, 113, 227, 0.3);
          background: rgba(0, 113, 227, 0.04);
        }

        .agenda-item.current {
          border-color: #30d158;
          background: rgba(48, 209, 88, 0.06);
          box-shadow: 0 0 20px rgba(48, 209, 88, 0.15);
        }

        .agenda-time {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
          min-width: 100px;
        }

        .agenda-time time {
          font-size: 13px;
          font-weight: 500;
          color: #f5f5f7;
          font-variant-numeric: tabular-nums;
        }

        .live-indicator {
          font-size: 9px;
          font-weight: 600;
          color: #30d158;
          background: rgba(48, 209, 88, 0.15);
          padding: 1px 6px;
          border-radius: 980px;
          animation: pulse 1.5s infinite;
        }

        .agenda-course {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding-left: 12px;
          border-left: 3px solid transparent;
        }

        .course-code {
          font-size: 12px;
          font-weight: 600;
          color: #2997ff;
        }

        .course-name {
          font-size: 14px;
          font-weight: 500;
          color: #f5f5f7;
        }

        .course-meta {
          font-size: 11px;
          color: #86868b;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .schedule-main-title { font-size: 28px; }
          .week-label { min-width: 140px; font-size: 12px; }
        }

        @media (max-width: 768px) {
          .apple-schedule-container { gap: 16px; }

          .schedule-headline-block {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
            padding-bottom: 16px;
          }

          .apple-header-actions {
            width: 100%;
            justify-content: space-between;
          }

          .week-navigator {
            order: -1;
            width: 100%;
            justify-content: space-between;
          }

          .week-label { min-width: auto; flex: 1; }

          .view-selector, .export-menu { flex-shrink: 0; }

          .apple-badges-row {
            width: 100%;
            justify-content: flex-start;
          }

          /* Tabla responsive - convertir a cards */
          .table-wrapper-apple {
            border-radius: 16px;
          }

          .apple-schedule-table thead {
            display: none;
          }

          .apple-schedule-table tbody {
            display: block;
          }

          .apple-schedule-table tr {
            display: block;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.06);
            border-radius: 12px;
            margin-bottom: 12px;
            padding: 12px 16px;
          }

          .tr-current-hour {
            border-color: rgba(0, 113, 227, 0.3);
            background: rgba(0, 113, 227, 0.04);
          }

          .apple-schedule-table td {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;
            border: none;
            border-bottom: 1px solid rgba(255, 255, 255, 0.04);
            height: auto;
          }

          .apple-schedule-table td:last-child {
            border-bottom: none;
          }

          .td-hour {
            background: none;
            font-size: 13px;
            font-weight: 600;
            color: #a1a1a6;
            padding-right: 12px;
          }

          .td-hour-current {
            color: #2997ff;
            background: none;
          }

          .tr-empty-row {
            display: none !important;
          }

          .td-cell {
            flex: 1;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
          }

          .td-cell::before {
            content: attr(data-day);
            font-size: 11.5px;
            font-weight: 600;
            color: #86868b;
            min-width: 74px;
            flex-shrink: 0;
          }

          .course-detail-callout {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
            padding: 14px 16px;
          }

          .td-empty {
            display: none;
          }

          .td-today-col {
            background: none;
          }

          .apple-course-chip {
            width: 100%;
            justify-content: flex-start;
            padding: 10px 12px;
          }

          .chip-text {
            font-size: 12px;
          }

          /* Filtro pills scroll horizontal */
          .filter-pills {
            overflow-x: auto;
            padding-bottom: 4px;
            -webkit-overflow-scrolling: touch;
          }

          .filter-pills::-webkit-scrollbar {
            height: 4px;
          }

          /* Agenda mobile */
          .agenda-view {
            padding: 16px;
            border-radius: 16px;
          }

          .agenda-item {
            flex-direction: column;
            gap: 8px;
            padding: 12px;
          }

          .agenda-time {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            min-width: auto;
          }

          .agenda-course {
            padding-left: 0;
            border-left: none;
            border-top: 2px solid;
            padding-top: 8px;
          }

          .course-meta { display: none; }

          .export-dropdown {
            left: 0;
            right: auto;
            min-width: 220px;
            max-width: calc(100vw - 48px);
          }
        }

        @media (max-width: 480px) {
          .schedule-main-title { font-size: 24px; }
          .filter-btn { padding: 4px 10px; font-size: 11px; }
          .apple-status-pill { padding: 4px 10px; font-size: 11px; }
          .detail-actions { flex-direction: column; width: 100%; }
          .apple-primary-mini-btn, .apple-close-btn { width: 100%; }
          .week-navigator { padding: 4px 8px; }
          .nav-btn { padding: 4px 6px; }
        }
      `}</style>
    );
  }
}
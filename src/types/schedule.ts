export interface Course {
  code: string;
  name: string;
  modality: 'VIRTUAL' | 'PRESENCIAL';
  type: 'T' | 'P' | 'L';
  section: string;
  professor?: string;
  room?: string;
  meetingUrl?: string;
  color: string;
}

export interface ScheduleSlot {
  day: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  startTime: string;
  endTime: string;
  course: Course | null;
}

export interface ScheduleData {
  semana: number; // offset desde semana actual (0 = esta semana)
  slots: ScheduleSlot[];
  updatedAt: string;
}

export type { ScheduleData as ScheduleDataType };

export interface WeekInfo {
  weekOffset: number;
  startDate: Date;
  endDate: Date;
  days: Date[];
  isCurrentWeek: boolean;
}

export const COURSE_COLORS: Record<string, Course['color']> = {
  'MC510': '#0071e3',
  'MC520': '#bf5af2',
  'MC500': '#30d158',
};

export const DEFAULT_COURSES: Course[] = [
  {
    code: 'MC510',
    name: 'Mecánica de Fluidos I',
    modality: 'VIRTUAL',
    type: 'T',
    section: 'C/D',
    professor: 'Ing. Pérez',
    room: 'Virtual',
    color: '#0071e3',
  },
  {
    code: 'MC520',
    name: 'Termodinámica Aplicada',
    modality: 'VIRTUAL',
    type: 'T',
    section: 'C/D',
    professor: 'Ing. García',
    room: 'Virtual',
    color: '#bf5af2',
  },
  {
    code: 'MC500',
    name: 'Mecánica de Sólidos II',
    modality: 'VIRTUAL',
    type: 'T',
    section: 'C/D',
    professor: 'Ing. López',
    room: 'Virtual',
    color: '#30d158',
  },
];

export const TIME_SLOTS = [
  '07-08', '08-09', '09-10', '10-11', '11-12', '12-13',
  '13-14', '14-15', '15-16', '16-17', '17-18', '18-19',
  '19-20', '20-21', '21-22', '22-23'
];

export const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export function getWeekInfo(offset: number = 0): WeekInfo {
  const now = new Date();
  const day = now.getDay() === 0 ? 7 : now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - day + 1 + offset * 7);
  monday.setHours(0, 0, 0, 0);

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });

  const endDate = new Date(days[6]);
  endDate.setHours(23, 59, 59, 999);

  return {
    weekOffset: offset,
    startDate: monday,
    endDate,
    days,
    isCurrentWeek: offset === 0,
  };
}

export function parseCourseString(str: string): Course | null {
  if (!str || !str.trim()) return null;

  // Formato: "MC510-C/D / VIRTUAL(T)"
  const match = str.match(/^(\w+)-([\w/]+)\s\/\s(\w+)\((\w)\)$/);
  if (!match) return null;

  const [, code, section, modality, type] = match;
  const courseDef = DEFAULT_COURSES.find(c => c.code === code);

  return {
    code,
    name: courseDef?.name || code,
    modality: modality as 'VIRTUAL' | 'PRESENCIAL',
    type: type as 'T' | 'P' | 'L',
    section,
    professor: courseDef?.professor,
    room: courseDef?.room,
    color: courseDef?.color || '#86868b',
  };
}

export function formatCourseString(course: Course): string {
  return `${course.code}-${course.section} / ${course.modality}(${course.type})`;
}

export function getDefaultScheduleData(): ScheduleData {
  const rawData = [
    ['07-08', '', '', '', '', '', '', ''],
    ['08-09', '', 'MC510-C/D / VIRTUAL(T)', 'MC520-C/D / VIRTUAL(T)', '', 'MC500-C/D / VIRTUAL(T)', '', ''],
    ['09-10', '', '', 'MC510-C/D / VIRTUAL(T)', '', '', '', ''],
    ['10-11', '', 'MC510-C/D / VIRTUAL(T)', '', '', '', '', ''],
    ['11-12', '', '', '', '', '', '', ''],
    ['12-13', '', '', '', '', '', '', ''],
    ['13-14', '', '', '', '', '', '', ''],
    ['14-15', '', '', '', '', 'MC520-C/D / VIRTUAL(T)', '', ''],
    ['15-16', '', '', '', '', '', '', ''],
    ['16-17', '', '', '', '', '', '', ''],
    ['17-18', '', '', 'MC520-C/D / VIRTUAL(T)', '', '', '', ''],
    ['18-19', '', '', '', '', '', '', ''],
    ['19-20', '', '', '', '', '', '', ''],
    ['20-21', '', '', '', '', '', '', ''],
    ['21-22', '', '', '', '', '', '', ''],
    ['22-23', '', '', '', '', '', '', ''],
  ];

  const slots: ScheduleSlot[] = rawData.flatMap((row, rowIdx) => {
    const timeSlot = row[0];
    const [start] = timeSlot.split('-');
    const end = String(parseInt(start) + 1).padStart(2, '0');

    return row.slice(1).map((cell, dayIdx) => ({
      day: (dayIdx + 1) as 1 | 2 | 3 | 4 | 5 | 6 | 7,
      startTime: `${start}:00`,
      endTime: `${end}:00`,
      course: cell ? parseCourseString(cell) : null,
    }));
  });

  return {
    semana: 0,
    slots,
    updatedAt: new Date().toISOString(),
  };
}

export const STORAGE_KEY = 'uni_horario_data';
export const WEEK_OFFSET_KEY = 'uni_horario_week_offset';
export const FILTER_KEY = 'uni_horario_filter';
export const MEETING_LINKS_KEY = 'uni_meeting_links';

export function getStoredMeetingLinks(): Record<string, string> {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(MEETING_LINKS_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Ignorar JSON inválido
      }
    }
  }
  return {};
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getStoredSchedule(): ScheduleData {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fallback al horario por defecto si el JSON guardado está corrupto
      }
    }
  }
  return getDefaultScheduleData();
}
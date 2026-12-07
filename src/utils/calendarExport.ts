import { getWeekInfo, type ScheduleData } from '../types/schedule';

function formatICSDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export function exportToICS(schedule: ScheduleData, weekOffset: number = 0): string {
  const week = getWeekInfo(weekOffset);
  const events: string[] = [];

  schedule.slots.forEach((slot) => {
    if (!slot.course) return;

    const dayDate = week.days[slot.day - 1];
    const [startHour] = slot.startTime.split(':').map(Number);
    const [endHour] = slot.endTime.split(':').map(Number);

    const dtStart = new Date(dayDate);
    dtStart.setHours(startHour, 0, 0, 0);

    const dtEnd = new Date(dayDate);
    dtEnd.setHours(endHour, 0, 0, 0);

    const course = slot.course;
    const summary = `${course.code} - ${course.name}`;
    const description = [
      `Curso: ${course.name} (${course.code})`,
      `Sección: ${course.section}`,
      `Modalidad: ${course.modality}`,
      `Tipo: ${course.type === 'T' ? 'Teórico' : course.type === 'P' ? 'Práctico' : 'Laboratorio'}`,
      course.professor ? `Docente: ${course.professor}` : '',
      course.room ? `Sala: ${course.room}` : '',
      'Facultad de Ingeniería Mecánica - UNI',
    ].filter(Boolean).join('\\n');

    const location = course.modality === 'VIRTUAL' ? 'Virtual - UNI FIM' : (course.room || 'FIM UNI');

    const uid = `${course.code}-${course.section}-${formatICSDate(dtStart)}@uni.edu.pe`;

    events.push([
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${formatICSDate(new Date())}`,
      `DTSTART:${formatICSDate(dtStart)}`,
      `DTEND:${formatICSDate(dtEnd)}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      'STATUS:CONFIRMED',
      'SEQUENCE:0',
      'TRANSP:OPAQUE',
      'END:VEVENT',
    ].join('\r\n'));
  });

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UNI FIM//Horario Academico//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Horario UNI FIM',
    'X-WR-TIMEZONE:America/Lima',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');

  return icsContent;
}

export function downloadICS(schedule: ScheduleData, weekOffset: number = 0, filename?: string): void {
  const icsContent = exportToICS(schedule, weekOffset);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename || `horario-uni-fim-semana-${weekOffset >= 0 ? '+' + weekOffset : weekOffset}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateGoogleCalendarUrl(
  schedule: ScheduleData,
  weekOffset: number = 0,
  courseCode?: string,
  meetingUrl?: string
): string {
  const slot = courseCode
    ? schedule.slots.find((s) => s.course?.code === courseCode)
    : schedule.slots.find((s) => s.course !== null);
  if (!slot?.course) return 'https://calendar.google.com/calendar/render';

  const week = getWeekInfo(weekOffset);
  const dayDate = week.days[slot.day - 1];
  const [startHour] = slot.startTime.split(':').map(Number);
  const [endHour] = slot.endTime.split(':').map(Number);

  const dtStart = new Date(dayDate);
  dtStart.setHours(startHour, 0, 0, 0);

  const dtEnd = new Date(dayDate);
  dtEnd.setHours(endHour, 0, 0, 0);

  const course = slot.course;
  const details = [
    `Curso: ${course.name} (${course.code})`,
    `Sección: ${course.section}`,
    `Modalidad: ${course.modality}`,
    `Tipo: ${course.type === 'T' ? 'Teórico' : course.type === 'P' ? 'Práctico' : 'Laboratorio'}`,
    course.professor ? `Docente: ${course.professor}` : '',
    meetingUrl ? `Enlace de reunión: ${meetingUrl}` : '',
    'Facultad de Ingeniería Mecánica - UNI',
  ].filter(Boolean).join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${course.code} - ${course.name}`,
    dates: `${formatICSDate(dtStart)}/${formatICSDate(dtEnd)}`,
    details,
    location: meetingUrl || (course.modality === 'VIRTUAL' ? 'Virtual - UNI FIM' : (course.room || 'FIM UNI')),
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
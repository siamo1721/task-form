export function parseDateTime(taskDate: string): Date | null {
  const regexForDate = /^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}$/;
  if (!regexForDate.test(taskDate)) {
    return null;
  }
  const date = taskDate.split(' ');
  const year = parseInt(date[0].slice(6));
  const month = parseInt(date[0].slice(3, 5));
  const day = parseInt(date[0].slice(0, 2));
  const hours = parseInt(date[1].slice(0, 2));
  const minutes = parseInt(date[1].slice(3));
  const currentDateTime = new Date(year, month - 1, day, hours, minutes);
  if (
    currentDateTime.getFullYear() === year &&
    currentDateTime.getMonth() === month - 1 &&
    currentDateTime.getDate() === day &&
    currentDateTime.getHours() === hours &&
    currentDateTime.getMinutes() === minutes
  ) {
    return currentDateTime;
  } else return null;
}
export function parseTimeSpent(timeSpent: string) {
  const regexForTimeSpent =
    /^(\d{1,2}д(?:\s+(?=\d{1,2}[чм]))?)?(\d{1,2}ч(?:\s+(?=\d{1,2}м))?)?(\d{1,2}м)?$/;
  const match = timeSpent.match(regexForTimeSpent);
  if (match === null || !match) {
    return null;
  }
  const days = match[1] ? parseInt(match[1]) : 0;
  const hours = match[2] ? parseInt(match[2]) : 0;
  const minutes = match[3] ? parseInt(match[3]) : 0;
  return days * 24 * 60 * 60 * 1000 + hours * 60 * 60 * 1000 + minutes * 60 * 1000;
}

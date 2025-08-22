import dayjs from 'dayjs';

export const formatDateToLocalTimestamp = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY HH:mm');
};

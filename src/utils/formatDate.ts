export const formatISOToDate = (value?: string) => {
  return value?.slice(0, 10)?.split('-')?.reverse()?.join('/');
};

export const formatDateToISO = (value?: string) => {
  return value?.slice(0, 10)?.split('/')?.reverse()?.join('-');
};

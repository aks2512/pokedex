import dayjs from 'dayjs';

export const formatStrapiDate = (value?: string) => {
  return value?.slice(0, 10)?.split('-')?.reverse()?.join('/');
};

export const unMask = (value: string) => {
  return value?.replace(/\D/g, '');
};

export const maskNumber = (value: string) => {
  return value?.replace(/\D/g, '');
};

export const formatDate = (value: string) => {
  return value?.slice(0, 10)?.split('-')?.reverse()?.join('/');
};

export const maskDate = (value: string) => {
  const formatedValue = unMask(value);
  const day =
    formatedValue?.length === 2 && Number(formatedValue.slice(0, 2)) > 31
      ? '31'
      : formatedValue.slice(0, 2);
  const month =
    formatedValue?.length === 4 && Number(formatedValue.slice(2, 4)) > 12
      ? '12'
      : formatedValue.slice(2, 4);
  const year = formatedValue.slice(4, 8);
  const newString = `${day}${month}${year}`;

  if (
    dayjs(`${year}-${month}-${day}`).isValid() &&
    formatedValue?.length === 8
  ) {
    return dayjs(`${year}-${month}-${day}`).format('DD/MM/YYYY');
  }
  return newString
    ?.replace(/(\d{1,2})/, '$1')
    ?.replace(/(\d{2})(\d{1,2})/, '$1/$2')
    ?.replace(/(\d{2})\/(\d{2})(\d{1,4})/, '$1/$2/$3')
    ?.slice(0, 10);
};

export const maskCNPJ = (value: string) => {
  return value
    ?.replace(/[^0-9]/g, '')
    ?.replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2')
    ?.slice(0, 18);
};

export const maskCEP = (cep: string) => {
  return cep
    ?.replace(/[^0-9]/g, '')
    ?.replace(/^(\d{1,5})$/, '$1')
    ?.replace(/^(\d{5})(\d+)$/, '$1-$2')
    ?.slice(0, 9);
};

export const maskDimension = (value: string) => {
  return value?.replace(/[^x0-9]+/g, '');
};

export const maskHour = (value: string) => {
  const valueFormatted = unformatCurrency(value);
  const masked = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(valueFormatted);
  const maskedArray = masked?.split(',');
  const hour = Number(maskedArray[0]?.padStart(2, '0'));
  const formatedHour = (hour < 23 ? hour : 23)?.toString()?.padStart(2, '0');
  const minutes = Number(maskedArray[1]?.padStart(2, '0'));
  const formatedMinutes = (minutes < 60 ? minutes : 59)
    ?.toString()
    ?.padStart(2, '0');
  return `${formatedHour}:${formatedMinutes}`;
};

export const maskWeight = (value: string) => {
  const valueFormatted = unformatCurrency(value);

  const masked = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(valueFormatted);
  return masked?.replace('R$ ', '');
};

export const unformatCurrency = (value: string | undefined) => {
  if (value !== undefined) {
    const valueFormatted = value
      ?.replace(',', '')
      ?.replace('.', '')
      ?.replace(/\D/g, '');

    return Number(valueFormatted) / 100;
  }
  return 0;
};

export const maskMoney = (value: string) => {
  const formatedValue = value?.replace(/\D/g, '');
  if (formatedValue?.length > 0) {
    return `R$ ${formatedValue
      ?.replace(/(\d)(\d{2})$/, '$1,$2')
      ?.replace(/(?=(\d{3})+(\D))\B/g, '.')}`;
  }
  return formatedValue;
};

export const maskPhone = (value: string) => {
  if (value?.length > 10) {
    return value
      ?.replace(/[^0-9]/g, '')
      ?.replace(/^(\d{2})(\d{5})(\d+)$.*/, '($1) $2-$3')
      ?.slice(0, 15);
  }

  return value
    ?.replace(/[^0-9]/g, '')
    ?.replace(/^(\d{2})(\d{4})(\d{4})$.*/, '($1) $2-$3')
    ?.slice(0, 14);
};

export const maskCPF = (value: string) => {
  return (
    value
      // delete letters
      ?.replace(/[^0-9]/g, '')
      ?.replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3}).(\d{3})(\d)/, '$1.$2.$3')
      .replace(/.(\d{3})(\d)/, '.$1-$2')
      ?.slice(0, 14)
  );
};

export const maskRG = (value: string) => {
  return value
    ?.replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2}).(\d{3})(\d)/, '$1.$2.$3')
    .replace(/.(\d{3})(\d)/, '.$1-$2');
};

export const currencyMask = (value: number) => {
  const masked = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(value);
  return masked;
};

export const maskCoin = (value: string) => {
  const formatedValue = unMaskCoin(value);
  const masked = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 1,
  }).format(formatedValue);
  return masked;
};

export const unMaskCoin = (value: string) => {
  if (!value) {
    return 0;
  }

  const unmasked = unMask(value);

  if (unmasked.length === 0) {
    return 0;
  }

  if (value.includes(',')) {
    return Number(unmasked) / 10;
  }

  return Number(unmasked);
};

export const maskPercent = (value: string) => {
  const formatedValue =
    value.match('%') !== null ? value : value?.slice(0, value.length - 1);
  const limitedValue =
    Number(unMask(formatedValue)) / 100 > 1
      ? 1
      : Number(unMask(formatedValue)) / 100;
  const masked = new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 0,
  }).format(limitedValue);
  return masked;
};

export const unMaskPercent = (value: string) => {
  if (!value) {
    return 0;
  }

  const unmasked = unMask(value);
  const formatedValue =
    value[value.length - 1] === ' '
      ? unmasked?.slice(0, unmasked.length - 1)
      : unmasked;

  if (formatedValue?.length === 0) {
    return 0;
  }

  return Number(formatedValue);
};

export const maskVisits = (value: string) => {
  const formatedValue = unMaskVisits(value);
  const masked = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 0,
  }).format(formatedValue);
  return masked?.concat(' visitas');
};

export const unMaskVisits = (value: string) => {
  if (!value) {
    return 0;
  }

  const unmasked = unMask(value);
  const formatedValue =
    value[value.length - 1] === 'a'
      ? unmasked?.slice(0, unmasked.length - 1)
      : unmasked;

  if (formatedValue?.length === 0) {
    return 0;
  }

  return Number(formatedValue);
};

export const maskDays = (value: string) => {
  const formatedValue = unMaskDays(value);
  const masked = new Intl.NumberFormat('pt-BR', {
    style: 'decimal',
    minimumFractionDigits: 0,
  }).format(formatedValue);
  return masked?.concat(' dias');
};

export const unMaskDays = (value: string) => {
  if (!value) {
    return 0;
  }

  const unmasked = unMask(value);
  const formatedValue =
    value[value.length - 1] === 'a'
      ? unmasked?.slice(0, unmasked.length - 1)
      : unmasked;

  if (formatedValue?.length === 0) {
    return 0;
  }

  return Number(formatedValue);
};

export const cardDateMask = (value: string) => {
  return value?.replace(/^(\d{2})(\d)/, '$1/$2');
};

export const cardNumberMask = (value: string) => {
  return value
    ?.replace(/^(\d{4})(\d)/, '$1 $2')
    .replace(/^(\d{4})\s(\d{4})(\d)/, '$1 $2 $3')
    .replace(/^(\d{4})\s(\d{4})\s(\d{4})(\d)/, '$1 $2 $3 $4');
};

export const CardNumberDashedMask = (value: string) => {
  return value
    ?.replace(/^(\d{4})(\d)/, '$1-$2')
    .replace(/^(\d{4})-(\d{4})(\d)/, '$1-$2-$3')
    .replace(/^(\d{4})-(\d{4})-(\d{4})(\d)/, '$1-$2-$3-$4');
};

export const notAllowReservedCharacters = (value: string) => {
  return value?.replace(/[^a-zA-Z0-9\u00C0-\u00FF\s]/g, '');
};

export const CPForCNPJMask = (value: string) => {
  const unmasked = unMask(value);

  if (unmasked?.length === 11) {
    return value
      ?.replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3}).(\d{3})(\d)/, '$1.$2.$3')
      .replace(/.(\d{3})(\d)/, '.$1-$2');
  }
  if (unmasked?.length === 14) {
    return value
      ?.replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1/$2')
      .replace(/(\d{4})(\d)/, '$1-$2');
  }

  return unmasked;
};

export const unmaskCurrency = (value: string) => {
  if (!value) {
    return 0;
  }

  const unmasked = unMask(value);

  if (unmasked.length === 0) {
    return 0;
  }

  if (value.includes(',')) {
    return Number(unmasked) / 100;
  }

  return Number(unmasked);
};

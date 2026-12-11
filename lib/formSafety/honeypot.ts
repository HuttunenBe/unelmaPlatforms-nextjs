import { HiddenField } from '@/types/formSafety.types';

const MIN_HUMAN_TIME = 3000;

export function checkHoneypotTimestamp(tsValue?: string) {
  if (!tsValue) return false;
  const ts = parseInt(tsValue, 10);
  if (isNaN(ts)) return false;
  return Date.now() - ts >= MIN_HUMAN_TIME;
}

export function honeypotFieldCheck(body: HiddenField) {
  if (body.unelma || !checkHoneypotTimestamp(body.timeStamp)) {
    return false;
  }
  return true;
}


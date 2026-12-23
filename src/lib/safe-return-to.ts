const ROOT_PATH = "/";
const BACKSLASH_CHAR_CODE = 92;
const AT_CHAR_CODE = 64;
const DEL_CHAR_CODE = 127;

const containsDisallowedReturnToChars = (value: string): boolean => {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (
      code < 32 ||
      code === DEL_CHAR_CODE ||
      code === BACKSLASH_CHAR_CODE ||
      code === AT_CHAR_CODE
    ) {
      return true;
    }
  }

  return false;
};

export const getSafeReturnTo = (
  returnTo: string | null,
  requestOrigin: string,
): string => {
  if (!returnTo) {
    return ROOT_PATH;
  }

  if (containsDisallowedReturnToChars(returnTo)) {
    return ROOT_PATH;
  }

  try {
    const url = new URL(returnTo, requestOrigin);

    if (url.origin !== requestOrigin) {
      return ROOT_PATH;
    }

    if (
      !url.pathname.startsWith("/") ||
      containsDisallowedReturnToChars(url.pathname)
    ) {
      return ROOT_PATH;
    }

    return url.pathname;
  } catch {
    return ROOT_PATH;
  }
};

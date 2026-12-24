export const shouldHideAuroraVariantsPreview = (
  vercelEnv: string | undefined = process.env.VERCEL_ENV,
): boolean => {
  return vercelEnv === "production";
};

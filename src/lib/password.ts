import bcrypt from "bcrypt";

export const hashPassword = (password: string) =>
  bcrypt.hash(password, process.env.BYCRIP_SOLT_ROUND!);

export const comparePassword = (password: string, hash: string) =>
  bcrypt.compare(password, hash);

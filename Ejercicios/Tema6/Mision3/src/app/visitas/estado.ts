export type Estado = {
  ok: boolean;
  mensaje: string;
  // Lo escrito, para reponerlo si hay un error
  campos?: { autor: string; mensaje: string };
};

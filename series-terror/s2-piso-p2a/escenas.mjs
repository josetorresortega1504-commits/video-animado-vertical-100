// Serie 2 · «El piso que no existe» · Parte 2 · si ganó la a
import path from "node:path";
import { fileURLToPath } from "node:url";
import { construir } from "../s2-p2.mjs";
construir(path.dirname(fileURLToPath(import.meta.url)), "a", { Yunas: ["Y", "unas"], Yque: ["Y", "que"] });

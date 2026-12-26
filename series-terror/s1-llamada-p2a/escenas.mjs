// Serie 1 · «La llamada de las 3:00» · Parte 2 · si ganó la a
import path from "node:path";
import { fileURLToPath } from "node:url";
import { construir } from "../s1-p2.mjs";
construir(path.dirname(fileURLToPath(import.meta.url)), "a", { "Vanna?": "Ana?" });

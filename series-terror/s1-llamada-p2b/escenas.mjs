// Serie 1 · «La llamada de las 3:00» · Parte 2 · ganó la B (versión con voces y resumen)
import path from "node:path";
import { fileURLToPath } from "node:url";
import { construir } from "../s1-p2b.mjs";
construir(path.dirname(fileURLToPath(import.meta.url)), { Yla: ["Y", "la"], Yuna: ["Y", "una"], Yen: ["Y", "en"], "Hola.¿Hay": ["¿Hola?", "¿Hay"], "eso.¿Qué": ["eso.", "¿Qué"], "Vanna?": "Ana?" });

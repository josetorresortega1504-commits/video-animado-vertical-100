// Serie 3 · «El pueblo que no sale en el mapa» · Parte 2 · si ganó la b
import path from "node:path";
import { fileURLToPath } from "node:url";
import { construir } from "../s3-p2.mjs";
construir(path.dirname(fileURLToPath(import.meta.url)), "b", { Yle: ["Y","le"] });

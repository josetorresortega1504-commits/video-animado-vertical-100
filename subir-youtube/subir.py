"""Sube a YouTube los vídeos de la lista «videos.csv» (título, descripción, miniatura y fecha de publicación).

Uso (en esta misma carpeta):  python subir.py
La primera vez se abre el navegador para que autorices tu canal; queda guardado en «token.json».
«client_secret.json» y «token.json» son secretos: no los compartas ni los subas a ningún sitio.
"""
import csv, os, sys, time
from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload

AQUI = os.path.dirname(os.path.abspath(__file__))
PERMISOS = ["https://www.googleapis.com/auth/youtube.upload", "https://www.googleapis.com/auth/youtube"]


def secreto():
    fijo = os.path.join(AQUI, "client_secret.json")
    if os.path.exists(fijo):
        return fijo
    for f in os.listdir(AQUI):  # vale también con el nombre largo que da Google
        if f.startswith("client_secret") and f.endswith(".json"):
            return os.path.join(AQUI, f)
    sys.exit("No encuentro el archivo client_secret….json en esta carpeta. Cópialo aquí (ver INSTRUCCIONES.txt).")


def conectar():
    tok = os.path.join(AQUI, "token.json")
    cred = Credentials.from_authorized_user_file(tok, PERMISOS) if os.path.exists(tok) else None
    if cred and cred.expired and cred.refresh_token:
        try:
            cred.refresh(Request())
        except Exception:
            cred = None
    if not cred or not cred.valid:
        cred = InstalledAppFlow.from_client_secrets_file(secreto(), PERMISOS).run_local_server(port=0)
    with open(tok, "w", encoding="utf-8") as f:
        f.write(cred.to_json())
    return build("youtube", "v3", credentials=cred)


def subir(yt, fila):
    ruta = os.path.join(AQUI, fila["archivo"])
    if not os.path.exists(ruta):
        print(f"  ✗ No existe {fila['archivo']}, lo salto."); return None
    cuerpo = {
        "snippet": {"title": fila["titulo"][:100], "description": fila["descripcion"].replace("\\n", "\n"),
                    "categoryId": fila.get("categoria") or "27", "defaultLanguage": fila.get("idioma") or "es"},
        "status": {"privacyStatus": fila.get("privacidad") or "private", "selfDeclaredMadeForKids": False},
    }
    if fila.get("publicar_en"):  # ej. 2026-12-20T18:00:00-06:00  → se publica sola a esa hora
        cuerpo["status"]["privacyStatus"] = "private"
        cuerpo["status"]["publishAt"] = fila["publicar_en"]
    pet = yt.videos().insert(part="snippet,status", body=cuerpo,
                             media_body=MediaFileUpload(ruta, chunksize=8 * 1024 * 1024, resumable=True))
    resp = None
    while resp is None:
        estado, resp = pet.next_chunk()
        if estado:
            print(f"  … {int(estado.progress() * 100)} %", end="\r")
    vid = resp["id"]
    print(f"  ✓ Subido: https://youtube.com/shorts/{vid}")
    mini = fila.get("miniatura")
    if mini and os.path.exists(os.path.join(AQUI, mini)):
        try:
            yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(os.path.join(AQUI, mini))).execute()
            print("  ✓ Miniatura puesta")
        except HttpError as e:
            print(f"  ! No pude poner la miniatura (¿canal sin verificar por teléfono?): {e.reason if hasattr(e, 'reason') else e}")
    return vid


def main():
    lista = os.path.join(AQUI, "videos.csv")
    with open(lista, encoding="utf-8-sig") as f:
        filas = list(csv.DictReader(f, delimiter=";"))
    hechos_f = os.path.join(AQUI, "subidos.txt")
    hechos = set(open(hechos_f, encoding="utf-8").read().split()) if os.path.exists(hechos_f) else set()
    pendientes = [x for x in filas if x["archivo"] not in hechos]
    if not pendientes:
        print("No hay vídeos pendientes en videos.csv."); return
    yt = conectar()
    for fila in pendientes:
        print(f"→ {fila['titulo']}")
        try:
            if subir(yt, fila):
                with open(hechos_f, "a", encoding="utf-8") as f:
                    f.write(fila["archivo"] + "\n")
        except HttpError as e:
            print(f"  ✗ Error de YouTube: {e}")
            if "quota" in str(e).lower():
                print("  Se acabó la cuota de hoy (unos 6 vídeos al día). Vuelve a ejecutarlo mañana."); break
        time.sleep(2)
    input("\nListo. Pulsa Enter para cerrar.")


if __name__ == "__main__":
    main()

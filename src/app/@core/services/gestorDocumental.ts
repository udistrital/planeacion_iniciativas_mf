import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { RequestManager } from './requestManager';

@Injectable({
  providedIn: 'root',
})
export class GestorDocumentalService {
  constructor(private request: RequestManager) {}

  /** Archivo en base64, sin el prefijo data: y con el relleno completo. */
  fileToBase64(archivo: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const lector = new FileReader();
      lector.readAsDataURL(archivo);
      lector.onload = () => {
        let codificado = String(lector.result).replace(/^data:(.*,)?/, '');
        if (codificado.length % 4 > 0) {
          codificado += '='.repeat(4 - (codificado.length % 4));
        }
        resolve(codificado);
      };
      lector.onerror = (error) => reject(error);
    });
  }

  /** URL local (blob:) del archivo del gestor documental. */
  getByUUID(uuid: string): Observable<string> {
    return this.request.get(environment.GESTOR_DOCUMENTAL_MID, `document/${uuid}`).pipe(
      take(1),
      map((documento: any) => URL.createObjectURL(this.archivoDe(documento.file, documento['file:content']['mime-type']))),
    );
  }

  private archivoDe(base64: string, tipo: string): Blob {
    const binario = atob(base64);
    const bytes = new Uint8Array(binario.length);
    for (let i = 0; i < binario.length; i++) {
      bytes[i] = binario.charCodeAt(i);
    }
    return new Blob([bytes], { type: tipo });
  }
}

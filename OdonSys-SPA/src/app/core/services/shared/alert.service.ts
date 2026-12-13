import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon, SweetAlertResult } from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  constructor() { }

  public showQuestionModal = async (title: string, text = '', icon: SweetAlertIcon = 'warning'): Promise<SweetAlertResult<any>> => {
    const result = await Swal.fire({
      title,
      text,
      icon: icon,
      showCancelButton: true,
      confirmButtonText: 'Si',
      cancelButtonText: 'No',
      reverseButtons: true,
      focusCancel: true,
      customClass: {
        cancelButton: 'btn btn-outline-primary p-t-12 p-b-12 p-l-16 p-r-16 m-r-12',
        confirmButton: 'btn btn-outline-primary p-t-12 p-b-12 p-l-18 p-r-18'
      },
      buttonsStyling: false
    })
    return result
  }


  public showSuccess = (title = 'Operación éxitosa'): void => {
    Swal.mixin({
      title,
      toast: true,
      position: 'bottom-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      icon: 'success',
      didOpen: (toast: any) => {
        toast.addEventListener('mouseenter', Swal.stopTimer)
        toast.addEventListener('mouseleave', Swal.resumeTimer)
      }
    }).fire()
  }

  public showError = (text = ''): void => {
    Swal.fire({
      title: 'Operación fallida',
      text,
      icon: 'error',
      confirmButtonText: 'De acuerdo',
      customClass: {
        confirmButton: 'btn btn-outline-primary',
      },
      buttonsStyling: false,
    })
  }

  // Error al iniciar la sesión (perfil/permisos). Bloquea la pantalla hasta que el usuario elige:
  // 'logout' siempre está disponible; 'retry' solo si el error puede ser temporal.
  public showSessionError = async (text: string, allowRetry: boolean): Promise<'logout' | 'retry'> => {
    const result = await Swal.fire({
      title: 'No se pudo iniciar sesión',
      text,
      icon: 'error',
      confirmButtonText: 'Cerrar sesión',
      showCancelButton: allowRetry,
      cancelButtonText: 'Reintentar',
      reverseButtons: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
      customClass: {
        cancelButton: 'btn btn-outline-primary p-t-12 p-b-12 p-l-16 p-r-16 m-r-12',
        confirmButton: 'btn btn-outline-primary p-t-12 p-b-12 p-l-18 p-r-18'
      },
      buttonsStyling: false
    })
    return result.isConfirmed ? 'logout' : 'retry'
  }

  public showInfo = (text = ''): void => {
    Swal.fire({
      title: 'Información',
      text,
      icon: 'info',
      confirmButtonText: 'De acuerdo',
      customClass: {
        confirmButton: 'btn btn-outline-primary p-t-12 p-b-12 p-l-18 p-r-18',
      },
      buttonsStyling: false
    })
  }
}

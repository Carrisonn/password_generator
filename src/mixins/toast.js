import Swal from 'sweetalert2'

export const toast = Swal.mixin({
  toast: true,
  background: '#a554f0',
  position: 'top',
  showConfirmButton: false,
  timer: 5000,
  padding: '0.5rem',
  color: '#fff'
})
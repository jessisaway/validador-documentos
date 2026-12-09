export function formatarCpf(valor) {
  return valor.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
}

export function formatarCnpj(valor) {
  return valor.replace(/^(.{2})(.{3})(.{3})(.{4})(.{2})$/, '$1.$2.$3/$4-$5');
}

export function formatarTelefone(valor) {
  return '+' + valor.replace(/^55(\d{2})(9\d{4})(\d{4})$/, '55 ($1) $2-$3');
}

export function formatarEvp(valor) {
  return valor.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}

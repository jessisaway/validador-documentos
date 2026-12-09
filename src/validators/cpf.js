function digitoCpf(base) {
  const soma = [...base].reduce((total, digito, indice) =>
    total + Number(digito) * (base.length + 1 - indice), 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

export function validarCpf(valor) {
  if (!/^\d{11}$/.test(valor) || /^(\d)\1{10}$/.test(valor)) return false;

  const base = valor.slice(0, 9);
  const primeiro = digitoCpf(base);
  const segundo = digitoCpf(base + primeiro);
  return valor.endsWith(`${primeiro}${segundo}`);
}

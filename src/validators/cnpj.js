function digitoCnpj(base) {
  const soma = [...base].reduce((total, caractere, indice) => {
    const peso = 2 + (base.length - 1 - indice) % 8;
    return total + (caractere.charCodeAt(0) - 48) * peso;
  }, 0);
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

export function validarCnpj(valor) {
  if (!/^[A-Z0-9]{12}\d{2}$/.test(valor) || /^(\d)\1{13}$/.test(valor)) return false;

  const base = valor.slice(0, 12);
  const primeiro = digitoCnpj(base);
  const segundo = digitoCnpj(base + primeiro);
  return valor.endsWith(`${primeiro}${segundo}`);
}

import { validarCpf } from './validators/cpf.js';
import { validarCnpj } from './validators/cnpj.js';
import { formatarCpf, formatarCnpj, formatarTelefone, formatarEvp } from './formatters.js';

const email = /^[a-z0-9.!#$'*+\/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/;
const evp = /^(?:[0-9a-f]{32}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i;
const cpfComMascara = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
const cnpj = /^(?:[a-z0-9]{12}\d{2}|[a-z0-9]{2}\.[a-z0-9]{3}\.[a-z0-9]{3}\/[a-z0-9]{4}-\d{2})$/i;
const celularNacional = /^(?:([1-9]\d)|\(([1-9]\d)\)) ?(9\d{4})[ -]?(\d{4})$/;

function valido(tipo, normalizada, formatar = valor => valor) {
  return { tipo, valido: true, normalizada, formatada: formatar(normalizada) };
}

function invalido(tipo, erro) {
  return { tipo, valido: false, normalizada: null, formatada: null, erro };
}

function classificarCpf(valor) {
  return validarCpf(valor)
    ? valido('CPF', valor, formatarCpf)
    : invalido('CPF', 'CPF com dígitos verificadores inválidos.');
}

export function classificarChave(entrada) {
  if (typeof entrada !== 'string' || !entrada.trim()) {
    return invalido(null, 'Informe uma chave PIX como texto.');
  }

  const valor = entrada.trim();
  if (valor.includes('@')) {
    const normalizada = valor.toLowerCase();
    return normalizada.length <= 77 && email.test(normalizada)
      ? valido('EMAIL', normalizada)
      : invalido('EMAIL', 'Formato de e-mail inválido.');
  }

  if (evp.test(valor)) {
    return valido('EVP', valor.replaceAll('-', '').toLowerCase(), formatarEvp);
  }

  if (cnpj.test(valor)) {
    const normalizada = valor.replace(/[./-]/g, '').toUpperCase();
    return validarCnpj(normalizada)
      ? valido('CNPJ', normalizada, formatarCnpj)
      : invalido('CNPJ', 'CNPJ com dígitos verificadores inválidos.');
  }

  if (cpfComMascara.test(valor)) return classificarCpf(valor.replace(/[.-]/g, ''));
  if (validarCpf(valor)) return classificarCpf(valor);

  if (valor.startsWith('+')) {
    const brasileiro = valor.startsWith('+55') && celularNacional.test(valor.slice(3).trimStart());
    const internacional = /^\+[1-9]\d{1,14}$/.test(valor);
    return brasileiro || internacional
      ? valido('TELEFONE', valor.replace(/[+ ()-]/g, ''), formatarTelefone)
      : invalido('TELEFONE', 'Formato de telefone inválido.');
  }

  if (celularNacional.test(valor)) {
    return valido('TELEFONE', '55' + valor.replace(/[ ()-]/g, ''), formatarTelefone);
  }

  if (/^\d{11}$/.test(valor)) return classificarCpf(valor);
  return invalido(null, 'Formato de chave PIX não reconhecido.');
}

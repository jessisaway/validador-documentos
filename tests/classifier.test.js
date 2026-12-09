import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { classificarChave } from '../src/classifier.js';

const casosValidos = [
  [' 529.982.247-25 ', 'CPF', '52998224725', '529.982.247-25'],
  ['11912345684', 'CPF', '11912345684', '119.123.456-84'],
  ['00.038.166/0001-05', 'CNPJ', '00038166000105', '00.038.166/0001-05'],
  ['12.abc.345/01de-35', 'CNPJ', '12ABC34501DE35', '12.ABC.345/01DE-35'],
  [' P.Ix+Tag@Exemplo.com ', 'EMAIL', 'p.ix+tag@exemplo.com', 'p.ix+tag@exemplo.com'],
  ['+55 (61) 91234-5678', 'TELEFONE', '5561912345678', '+55 (61) 91234-5678'],
  ['61912345678', 'TELEFONE', '5561912345678', '+55 (61) 91234-5678'],
  ['+11912345684', 'TELEFONE', '11912345684', '+11912345684'],
  ['123E4567E89B12D3A456426655440000', 'EVP', '123e4567e89b12d3a456426655440000', '123e4567-e89b-12d3-a456-426655440000'],
  ['123e4567-e89b-12d3-a456-426655440000', 'EVP', '123e4567e89b12d3a456426655440000', '123e4567-e89b-12d3-a456-426655440000'],
];

for (const [entrada, tipo, normalizada, formatada] of casosValidos) {
  test(`classifica ${entrada}`, () => {
    assert.deepEqual(classificarChave(entrada), { tipo, valido: true, normalizada, formatada });
  });
}

for (const [entrada, tipo] of [
  ['529.982.247-24', 'CPF'],
  ['11111111111', 'CPF'],
  ['00000000000000', 'CNPJ'],
  ['12ABC34501DE34', 'CNPJ'],
  ['contato@-exemplo.com', 'EMAIL'],
  ['a'.repeat(66) + '@example.com', 'EMAIL'],
  ['+012345', 'TELEFONE'],
  ['+55 (61 91234-5678', 'TELEFONE'],
  ['123e4567-e89b-12d3-a456-42665544000z', null],
  ['529?982?247?25', null],
  ['', null],
  [52998224725, null],
]) {
  test(`rejeita ${JSON.stringify(entrada)}`, () => {
    const resultado = classificarChave(entrada);
    assert.equal(resultado.valido, false);
    assert.equal(resultado.tipo, tipo);
    assert.equal(resultado.normalizada, null);
    assert.equal(resultado.formatada, null);
    assert.ok(resultado.erro);
  });
}

test('CLI imprime JSON e sinaliza entradas inválidas', () => {
  const cli = fileURLToPath(new URL('../src/cli.js', import.meta.url));
  const executar = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

  const sucesso = executar('529.982.247-25');
  assert.equal(sucesso.status, 0);
  assert.equal(JSON.parse(sucesso.stdout).normalizada, '52998224725');

  const falha = executar('texto qualquer');
  assert.equal(falha.status, 1);
  assert.equal(JSON.parse(falha.stdout).valido, false);
  assert.equal(executar().status, 2);
});

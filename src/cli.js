import { classificarChave } from './classifier.js';

const argumentos = process.argv.slice(2);

if (argumentos.length === 1 && ['--help', '-h'].includes(argumentos[0])) {
  console.log('Uso: node src/cli.js "CHAVE"');
} else if (argumentos.length !== 1) {
  console.error('Uso: node src/cli.js "CHAVE"');
  process.exitCode = 2;
} else {
  const resultado = classificarChave(argumentos[0]);
  console.log(JSON.stringify(resultado, null, 2));
  if (!resultado.valido) process.exitCode = 1;
}

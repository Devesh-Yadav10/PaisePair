#!/usr/bin/env node
'use strict';
// The standalone file contains the canonical, dependency-free matching engine.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { TextDecoder } = require('node:util');

function engine() {
  const html = fs.readFileSync(path.join(__dirname, 'PaisePair.html'), 'utf8');
  const source = /<script id="engine">([\s\S]*?)<\/script>/.exec(html);
  if (!source) throw Error('Matching engine missing in PaisePair.html');
  return vm.runInNewContext(source[1] + '\nPaisePair;', {}, {filename:'engine.js'});
}
module.exports = engine();
if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    if (args.length < 3 || args.length > 4 || (args[3] !== undefined && !/^\d{1,3}$/.test(args[3]))) {
      throw Error('Usage: node cli.cjs invoices.csv payments.csv results.csv [days]');
    }
    const read = file => {
      const stat = fs.statSync(file);
      if (!stat.isFile() || stat.size > 5000000) throw Error('Expected a CSV file of up to 5 MB.');
      return new TextDecoder('utf-8', {fatal:true}).decode(fs.readFileSync(file));
    };
    const inputs = args.slice(0,2).map(read);
    if (inputs[0].trim() === inputs[1].trim()) throw Error('Both inputs have identical contents.');
    const rows = module.exports.compare(...inputs, Number(args[3] ?? 3));
    fs.writeFileSync(args[2], module.exports.exportCSV(rows), {flag:'wx',mode:0o600});
    const count = status => rows.filter(x => x.status === status).length;
    console.log(count('Matched')+' pairs, '+count('Review')+' review records, '+count('Unmatched')+' unmatched records.');
  } catch(e) {
    console.error(e.code === 'EEXIST' ? 'Output exists. Choose a different path.' : e.message);
    process.exitCode = 1;
  }
}

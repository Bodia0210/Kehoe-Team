const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

/** Load the real classic scripts in page order; suppress only the final UI bootstrap. */
module.exports = function model(saved = null) {
  const store = new Map(saved ? [['kel-connect-public-demo-v2', saved]] : []);
  const context = vm.createContext({
    Intl,
    Date,
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    RegExp,
    JSON,
    TextEncoder,
    crypto: require('node:crypto').webcrypto,
    localStorage: {
      getItem: (key) => store.get(key) || null,
      setItem: (key, value) => store.set(key, value),
    },
    document: { addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] },
    window: { addEventListener() {} },
  });
  const root = path.resolve(__dirname, '../..');
  for (const name of ['app.js', 'attachments.js', 'milestones.js', 'hr.js']) {
    let source = fs.readFileSync(path.join(root, name), 'utf8');
    if (name === 'hr.js') source = source.replace(/initializeHR\(\);\s*render\(\);\s*$/, '');
    vm.runInContext(source, context, { filename: name });
  }
  const run = (expression) => vm.runInContext(expression, context);
  run('initializeHR(); toast = () => {};');
  return { run, store };
};

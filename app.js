function add(a, b) {
  // ABSICHTLICHER LINTER-FEHLER:
  // 'var' ist veraltet und wird von unserem Linter (ESLint)
  // als Fehler erkannt. Die Tests schlagen hier aber nicht fehl.
  var result = a + b;
  
  return result;
}

// Diese Zeile ist für das Test-Framework
module.exports = add;
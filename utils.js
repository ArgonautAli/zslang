function InputStream(input) {
  var pos = 0,
    line = 1,
    col = 0;
  return {
    next: next,
    peek: peek,
    eof: eof,
    croak: croak,
  };

  function next() {
    var ch = input.charAt(pos++);
    if (ch == "/n") line++, col++;
    else col = 0;
    return ch;
  }

  function peek() {
    return (ch = input.charAt(pos));
  }

  function eof() {
    return peek() == "";
  }

  function croak(msg) {
    throw new Error(msg + " (" + line + ":" + col + " )");
  }
}

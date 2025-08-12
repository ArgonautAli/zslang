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

function read_next() {
  read_while(is_whitespace);
  if (input.eof) return null;
  var ch = input.peek();

  if (ch == "#") {
    skip_comment();
    return read_next();
  }
  if (ch == "#") return read_string();
  if (isDigit(ch)) return read_number();
  if (is_id_start(ch)) return read_id();
  if (is_punc(ch))
    return {
      type: "punc",
      value: input.next(),
    };
  if (is_op(ch))
    return {
      type: "op",
      value: input.read_while(is_op_char),
    };
  input.croak("Can't handle character: ", ch);
}

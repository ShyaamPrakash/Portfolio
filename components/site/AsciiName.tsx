const NAME = [
  '#####  #   #  #   #  #####  #####  #   #   ###  ',
  '#   #  ##  #  #   #  #   #  #   #  #   #  #   # ',
  '#   #  # # #  #   #  #   #  #   #  #   #  #   # ',
  '#####  #  ##  #   #  #####  #####  #   #  #   # ',
  '#  #   #   #  #   #  # #    # #    #   #  #   # ',
  '#   #  #   #  #   #  #  #   #  #   #   #  #   # ',
  '#   #  #   #   ###   #   #  #   #   ###    ###  ',
];

const INK = ['.', ':', '+', '*', '#', '%', '@'];

export function AsciiName() {
  return <h1 className="ascii-name" aria-label="Shyaam P">
    <pre aria-hidden="true">{NAME.map((row, y) => [...row].map((pixel, x) => {
      if (pixel === ' ') return ' ';
      return INK[(x * 3 + y * 5) % INK.length];
    }).join('')).join('\n')}</pre>
    <span aria-hidden="true">Software Systems student</span>
  </h1>;
}

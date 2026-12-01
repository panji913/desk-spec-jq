# L54-split-join

`split(s)` on a plain string separator, and `join(s)`.

## split(s)

Cuts a string around its separator, keeping every piece, in order.
The separator is plain text, never a pattern.

- `"a,b,c" | split(",")` gives `["a","b","c"]`.
- The empty string has no pieces: `"" | split(",")` and `"" | split("")`
  both give `[]`.
- An empty separator cuts between code points, an astral character
  staying whole: `"a😀b" | split("")` gives `["a","😀","b"]`.
- A separator the string never holds, or one longer than the string,
  leaves the string whole: `"abc" | split("abcd")` gives `["abc"]`.
- A separator at either end leaves an empty piece there:
  `"XaX" | split("X")` gives `["","a",""]`.
- A repeated separator is cut left to right without overlap:
  `"aaa" | split("aa")` gives `["","a"]`.
- An input or a separator that is not a string raises
  `split input and separator must be strings`.

## join(s)

Builds a string from the elements of an array, or the values of an
object in key order, with the separator between them.

- `["a","b"] | join(",")` gives `"a,b"`; `[] | join(",")` gives `""`.
- The separator goes before every element after the first, so
  `["","a"] | join(",")` gives `",a"`.
- An element joins by its text: a number by jq's text of it
  (`[1,2] | join(",")` gives `"1,2"`), a boolean by its name, null
  as nothing (`[null] | join(",")` gives `""`).
- An array or object element is not turned into text: adding it
  raises the `+` error for the pair, quoting the string built so far
  (`["1","2",{"a":1}] | join(",")` raises
  `string ("1,2,") and object ({"a":1}) cannot be added`).
- The separator is added as it stands, so a separator that is not a
  string — null aside, which adds nothing — raises the same `+`
  error (`["a","b"] | join(1)` raises
  `string ("a") and number (1) cannot be added`). A single element,
  or none, never touches the separator, so `["a"] | join(1)` gives
  `"a"`.
- An input that is not an array or an object raises
  `Cannot iterate over <type> (<value>)`, as `.[]` does.

## Parents

L12-call and L15-try, both landed. The leaf registers two value
builtins, `split/1` and `join/1`, and touches no other file.

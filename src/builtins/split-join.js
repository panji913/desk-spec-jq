// L54-split-join: split(s) on a plain string separator, and join(s).
//
// split cuts a string around its separator, keeping every piece, and
// join builds a string from the elements of an array, or the values
// of an object, with the separator between them. Both are value
// builtins: each takes one argument that is already a value, and
// answers one value, or raises jq's error for the input it was given.

import { JqError } from '../core/errors.js';
import { formatNumber } from '../core/dump.js';
import { describe, typeError2 } from '../core/messages.js';
import { defineBuiltin } from '../core/registry.js';
import { isObject } from '../core/value.js';

/** jq's message when split's input or its separator is not a string. */
const SPLIT_STRINGS = 'split input and separator must be strings';

/**
 * split(s): the pieces of a string around a plain separator.
 * The empty string has no pieces at all, whatever the separator is.
 * An empty separator cuts between code points, an astral character
 * staying whole. Any other separator is plain text, never a pattern:
 * split(".") cuts on the dot itself, and a separator longer than the
 * string, or one the string never holds, leaves the string whole.
 */
function splitString(input, separator) {
  if (typeof input !== 'string' || typeof separator !== 'string') {
    throw new JqError(SPLIT_STRINGS);
  }
  if (input === '') return [];
  if (separator === '') return Array.from(input);
  return input.split(separator);
}

/**
 * The elements join walks over: an array's in order, an object's
 * values in the object's key order. Anything else is not a walk:
 * jq raises `Cannot iterate over <type> (<value>)` for it.
 */
function elementsOf(input) {
  if (Array.isArray(input)) return input;
  if (isObject(input)) return Object.values(input);
  throw new JqError(`Cannot iterate over ${describe(input)}`);
}

/**
 * The separator between two elements, added as it stands: a string
 * joins on, null adds nothing, and anything else is the `+` error
 * for the pair, quoting the string built so far. The separator is
 * only ever added before a second or later element, so a separator
 * of the wrong kind is never noticed on one element or none.
 */
function addSeparator(built, separator) {
  if (typeof separator === 'string') return built + separator;
  if (separator === null) return built;
  throw typeError2(built, separator, 'cannot be added');
}

/**
 * One element, added to the string built so far. A string joins as
 * it is; a number by jq's text of it, a boolean by its name, null
 * as nothing. An array or an object is not turned into text: adding
 * one is the `+` error for the pair, quoting the string built so far.
 */
function addElement(built, element) {
  if (typeof element === 'string') return built + element;
  if (typeof element === 'number') return built + formatNumber(element);
  if (typeof element === 'boolean') return built + (element ? 'true' : 'false');
  if (element === null) return built;
  throw typeError2(built, element, 'cannot be added');
}

/**
 * join(s): the elements, with s between them. The result starts
 * empty, and each element after the first is reached through the
 * separator, so the error a wrong separator or a wrong element
 * raises quotes exactly the string built up to that point.
 */
function joinStrings(input, separator) {
  const elements = elementsOf(input);
  let built = '';
  let first = true;
  for (const element of elements) {
    if (!first) built = addSeparator(built, separator);
    built = addElement(built, element);
    first = false;
  }
  return built;
}

defineBuiltin({ name: 'split', arity: 1, fn: splitString });
defineBuiltin({ name: 'join', arity: 1, fn: joinStrings });

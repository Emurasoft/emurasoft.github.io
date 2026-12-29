# Regex Object

This object searches a string with the regular expressions of EmEditor. To get it, use [`editor.regex`](../editor/regex). See also [Collect or Change Matched Strings (Tutorial)](../tutorial/tutorial_matches).

## Properties

| Property | Description |
| --- | --- |
| [`Engine`](engine) | Sets or retrieves the type of the regular expression engine. |
| [`ExFlags`](ex_flags) | Sets or retrieves the extended search flags. |
| [`Flags`](flags) | Sets or retrieves the search flags. |
| [`Fuzzy`](fuzzy) | Sets or retrieves the fuzzy matching flag. |
| [`Global`](global) | Sets or retrieves whether `Find` continues from the last match, and whether `Replace` replaces all the matches. The default is false. |
| [`IgnoreCase`](ignore_case) | Sets or retrieves whether the regular expression ignores cases. |
| [`match`](match) | Retrieves the Matches collection of the last match. |
| [`OnlyWord`](only_word) | Sets or retrieves whether the regular expression matches only whole words. |
| [`Pattern`](pattern) | Sets or retrieves the regular expression pattern. |
| [`SeparateCrLf`](separate_cr_lf) | Sets or retrieves whether the regular expression treats CR and LF separately. |

## Methods

| Method | Description |
| --- | --- |
| [`Find`](find) | Searches the specified string for the regular expression and returns a Matches collection if a match is found. |
| [`Replace`](replace) | Searches the specified string for the regular expression and replaces it with the specified string. |
| [`Test`](test) | Tests whether the whole string matches the regular expression. |

## Examples

### \[JavaScript\]

The following example displays all the numbers in the document.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
strText = document.Text;
str = "";
while( m = re.Find( strText ) ) {
	str += m.Item( 0 ).Value + "\r\n";
}
alert( str );
```

## Version

Supported on EmEditor Professional Version 15.9 or later.

```{toctree}
:hidden:
:maxdepth: 1
engine
ex_flags
find
flags
fuzzy
global
ignore_case
match
only_word
pattern
replace
separate_cr_lf
test
```

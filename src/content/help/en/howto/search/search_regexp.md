# To Use Regular Expressions

A regular expression describes a pattern of text. Use it to find text that is not always the same, such as numbers, dates, or email addresses.

1. On the **Search** menu, select [**Find**](../../cmd/search/edit_find), [**Replace**](../../cmd/search/edit_replace), or [**Find in Files**](../../cmd/search/grep).
2. Select **Regular expressions**.
3. In the **Find** box, type the pattern. To insert a special character, click the **\>** button next to the box.
4. Click **Find Next**, or the button that you need.

For example, `\d+` finds a number, and `^Error` finds lines that start with "Error".

## Characters with a Special Meaning

These characters do not match themselves in a regular expression:

```text
. * + ? ^ $ | \ ( ) [ ] { }
```

To find one of them, type `\` before it. For example, `\(` finds an opening parenthesis. If you do not need a pattern, select **(None)** instead.

## To Use the Found Text in the Replacement

Put parentheses around a part of the pattern, and type `\1` in the **Replace with** box for the first part, `\2` for the second, and so on.

For example, to change "John Smith" to "Smith, John":

- **Find**: `(\w+) (\w+)`
- **Replace with**: `\2, \1`

## See Also

- [Regular Expression Syntax](search_regexp_syntax)
- [Regular Expression Search Examples](search_reg_exp_ex)
- [Replacement Expression Syntax](replacement_expression_syntax)
- [To Copy All the Matches to a New Document](search_extract)

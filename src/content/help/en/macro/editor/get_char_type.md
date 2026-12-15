# GetCharType Method (Editor Object)

Retrieves the type of the specified character.

### \[JavaScript\]

```javascript
nType = editor.GetCharType( strChar );
```

### \[VBScript\]

```vbscript
nType = editor.GetCharType( strChar )
```

## Parameters

`strChar`

Specifies the character. If the string contains more than one character, only the first character is examined.

## Return Values

Returns one of the following values.

|     |     |
| --- | --- |
| 0 | The string is empty. |
| 1 | Half-width space. |
| 2 | Half-width mark. |
| 3 | Half-width letter or digit, or a character specified as a word character. |
| 4 | Half-width katakana. |
| 5 | Half-width katakana mark. |
| 6 | Full-width space. |
| 7 | Full-width mark. |
| 8 | Full-width letter or digit. |
| 9 | Hiragana. |
| 10 | Full-width katakana. |
| 11 | Kanji and other full-width characters. |
| 12 | Full-width kana mark. |
| 15 | Hangul. |

## Examples

### \[JavaScript\]

```javascript
alert( editor.GetCharType( "A" ) );  // 3
```

### \[VBScript\]

```vbscript
alert editor.GetCharType( "A" )  ' 3
```

## Version

Supported on EmEditor Professional Version 19.1 or later.

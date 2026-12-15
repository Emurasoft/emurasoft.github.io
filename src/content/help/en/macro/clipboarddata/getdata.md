# getData Method (clipboardData Object)

Retrieves the data in the specified format from the Clipboard.

### \[JavaScript\]

```javascript
sData = clipboardData.getData( sDataFormat, iPos );
```

### \[VBScript\]

```vbscript
sData = clipboardData.getData( sDataFormat, iPos )
```

## Parameters

`sDataFormat`

String that specifies one or more of the following data format values.

|     |     |
| --- | --- |
| Text | Specifies the text format. |
| LineText | Specifies the line text format. |
| BoxText | Specifies the box text format. |
| Cell | Specifies the cell format. |
| html | Specifies the HTML format. |

If LineText, BoxText, or Cell is specified and the data is not in that format, an empty string is returned.

`iPos`

Optional. Specifies the position in the Clipboard history if you want to retrieve older clipboard data. If this is -1 or omitted, the current data is retrieved. This value must be 0 or -1 if "html" is specified in the `sDataFormat` parameter.

## Examples

### \[JavaScript\]

```javascript
str = clipboardData.getData("Text");
```

### \[VBScript\]

```vbscript
str = clipboardData.getData("Text")
```

The following macro displays the clipboard history, and selecting an item will insert that text.

### \[JavaScript\]

```javascript
menu = CreatePopupMenu();
i = 0;
do {
str = clipboardData.getData("text", i);
if( str.length == 0 ) break;
str = str.substr( 0, 40 )
menu.Add( str, i + 100 );
i++;
} while( 1 );
result = menu.Track( 0 );
if( result != 0 ) {
s = clipboardData.getData("text", result - 100);
document.write( s );
}
```

The following macro pastes the clipboard contents as HTML format.

### \[JavaScript\]

```javascript
str = clipboardData.getData("html");
document.selection.Text = str;
```

## Version

Supported on EmEditor Professional Version 5.00 or later.

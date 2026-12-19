# getData 方法 (clipboardData 物件)

以指定格式從剪貼簿檢索資料。

### \[JavaScript\]

```javascript
sData = clipboardData.getData( sDataFormat[, iPos] );
```

### \[VBScript\]

```vbscript
sData = clipboardData.getData( sDataFormat[, iPos] )
```

## 參數

`sDataFormat`

指定下列資料格式值之一的字串。

|     |     |
| --- | --- |
| Text | 指定文字格式。 |
| LineText | 指定行文字格式。 |
| BoxText | 指定框文字格式。 |
| Cell | 指定儲存格格式。 |
| html | 指定 HTML 格式。 |

如果指定了 LineText、BoxText 或 Cell，而資料不是該格式，則返回空字串。

`iPos`

選用。如果要檢索較舊的剪貼簿資料，請指定剪貼簿記錄中的位置。如果此參數為 -1 或被省略，則檢索目前的資料。如果 `sDataFormat` 參數指定為 "html"，則該值必須為 0 或 -1。

## 範例

### \[JavaScript\]

```javascript
str = clipboardData.getData("Text");
```

### \[VBScript\]

```vbscript
str = clipboardData.getData("Text")
```

下列巨集顯示剪貼簿記錄，並且選擇一個項目會插入該文字內容。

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

下列巨集把剪貼簿內容貼上為 HTML 格式。

### \[JavaScript\]

```javascript
str = clipboardData.getData("html");
document.selection.Text = str;
```

## 版本

支援 EmEditor 5.00 或之後的版本。

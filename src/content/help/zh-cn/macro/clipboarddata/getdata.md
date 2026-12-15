# getData 方法 (clipboardData 对象)

从剪贴板上用指定的格式检索数据。

### \[JavaScript\]

```javascript
sData = clipboardData.getData( sDataFormat, iPos );
```

### \[VBScript\]

```vbscript
sData = clipboardData.getData( sDataFormat, iPos )
```

## 参数

`sDataFormat`

指定一个或多个下列数据格式值的字符串。

|     |     |
| --- | --- |
| Text | 指定文本格式。 |
| LineText | 指定行文本格式。 |
| BoxText | 指定框文本格式。 |
| Cell | 指定单元格格式。 |
| html | 指定 HTML 格式。 |

如果指定了 LineText、BoxText 或 Cell，而数据不是该格式，则返回空字符串。

`iPos`

可选项。在剪贴板记录中指定位置如果你想要检索旧的剪贴板记录。如果该参数值是 -1 或被省略，当前数据会被检索。该值必须是 0 或 -1 如果 "html" 被指定为 `sDataFormat` 参数。

## 示例

### \[JavaScript\]

```javascript
str = clipboardData.getData("Text");
```

### \[VBScript\]

```vbscript
str = clipboardData.getData("Text")
```

下列宏显示剪贴板记录；选择一个项目会插入该文本内容。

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

下列宏把剪贴板内容粘贴为 HTML 格式。

### \[JavaScript\]

```javascript
str = clipboardData.getData("html");
document.selection.Text = str;
```

## 版本

支持 EmEditor 5.00 或之后的版本。

# write 方法 (OutputBar 对象)

追加一个字符串到输出栏上。

### \[JavaScript\]

```javascript
OutputBar.write( str );
```

### \[VBScript\]

```vbscript
OutputBar.write str
```

## 参数

`str`

指定要追加的字符串。

## 示例

### \[JavaScript\]

下面的示例在输出栏的一行中写入三个单词。

```javascript
OutputBar.Visible = true;
OutputBar.write( "one " );
OutputBar.write( "two " );
OutputBar.write( "three\r\n" );
```

## 版本

支持 EmEditor 7.00 或之后的版本。

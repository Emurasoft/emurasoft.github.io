# write 方法 (OutputBar 物件)

附加一個字串到輸出列上。

### \[JavaScript\]

```javascript
OutputBar.write( str );
```

### \[VBScript\]

```vbscript
OutputBar.write str
```

## 參數

`str`

指定要附加的字串。

## 範例

### \[JavaScript\]

以下範例會在輸出列的同一行中寫入三個單字。

```javascript
OutputBar.Visible = true;
OutputBar.write( "one " );
OutputBar.write( "two " );
OutputBar.write( "three\r\n" );
```

## 版本

支援 EmEditor 7.00 或之後的版本。

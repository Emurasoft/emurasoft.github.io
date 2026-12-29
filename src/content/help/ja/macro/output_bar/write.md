# write メソッド (OutputBar オブジェクト)

アウトプット バーに文字列を追加します。

### \[JavaScript\]

```javascript
OutputBar.write( str );
```

### \[VBScript\]

```vbscript
OutputBar.write str
```

## パラメーター

`str`

追加する文字列を指定します。

## 例

### \[JavaScript\]

次の例では、アウトプット バーの 1 行に 3 つの単語を書き込みます。

```javascript
OutputBar.Visible = true;
OutputBar.write( "one " );
OutputBar.write( "two " );
OutputBar.write( "three\r\n" );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

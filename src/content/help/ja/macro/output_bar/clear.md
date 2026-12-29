# Clear メソッド (OutputBar オブジェクト)

アウトプット バーの中身をクリアします。

### \[JavaScript\]

```javascript
OutputBar.Clear();
```

### \[VBScript\]

```vbscript
OutputBar.Clear
```

## 例

### \[JavaScript\]

次の例では、以前の内容を消去し、新しい結果を表示します。

```javascript
OutputBar.Clear();
OutputBar.Visible = true;
OutputBar.writeln( document.GetLines() + " lines" );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

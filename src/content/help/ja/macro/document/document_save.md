# Save メソッド (Document オブジェクト)

文書を保存します。

### \[JavaScript\]

```javascript
document.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
document.Save [ strName ]
```

## パラメーター

`strName`

省略できます。保存するファイル名を完全パスと名前で指定します。省略すると、名前を付けて保存するダイアログ ボックスが表示されます。

## 例

### \[JavaScript\]

次の例では、文書を指定したファイル名で保存します。

```javascript
document.Save( "C:\\Test\\file.txt" );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。

# GetUnicodeName メソッド (Editor オブジェクト)

指定された文字または文字列の Unicode 名を取得します。

### \[JavaScript\]

```javascript
strName = editor.GetUnicodeName( strChar );
```

### \[VBScript\]

```vbscript
strName = editor.GetUnicodeName( strChar )
```

## パラメーター

`strChar`

ソース文字または文字列を指定します。

## 戻り値

戻り値は、指定された文字または文字列の Unicode 名です。

## 例

### \[JavaScript\]

次の例では、「A」の Unicode 名を表示します。

```javascript
alert( editor.GetUnicodeName( "A" ) );
```

## バージョン

EmEditor Professional Version 19.1 以上で利用できます。

# clipboardData プロパティ (Window オブジェクト)

[clipboardData オブジェクト](../clipboarddata/index) を取得します。

### \[JavaScript\]

```javascript
clip = clipboardData;
```

### \[VBScript\]

```vbscript
Set clip = clipboardData
```

## 例

### \[JavaScript\]

次の例では、文書のパスをクリップボードにコピーします。

```javascript
clipboardData.setData( "text", document.FullName );
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。

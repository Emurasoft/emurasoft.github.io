# RearrangeColumns メソッド (Document オブジェクト)

CSV 列を再配置します。

### \[JavaScript\]

```javascript
document.RearrangeColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.RearrangeColumns strColumns
```

## パラメーター

`strColumns`

再配置する列の順番を示す文字列を指定します。例えば、「1, 3, 5」は、元の CSV 文書の 1番目、3番目、5番目の列を結果に含めることを示します。

## 例

### \[JavaScript\]

次の例では、3 列目を先頭の列に移動します。

```javascript
document.RearrangeColumns( "3,1,2" );
```

## バージョン

EmEditor Professional Version 22.1 以上で利用できます。

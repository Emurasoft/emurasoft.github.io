# MemorySize プロパティ (Document オブジェクト)

文書で使用されている1かたまりのメモリ サイズの最大値を取得、または設定します。値はビット数で、n は 2 の n 乗バイトを意味し、16 ～ 31 です。既定値は、\[カスタマイズ\] ダイアログ ボックスの [\[高度\] ページ](../../dlg/customize/advanced/index) の \[メモリ サイズ\] テキスト ボックスで指定された値になります。プロパティの取得 (n = document.MemorySize) は常に成功しますが、設定 (document.MemorySize = n) は、文書が既に指定されたサイズより大きなメモリ サイズを使用している場合、例外を発生させることがあります。

### \[JavaScript\]

```javascript
n = document.MemorySize;
document.MemorySize = n;
```

### \[VBScript\]

```vbscript
n = document.MemorySize
document.MemorySize = n
```

## 例

### \[JavaScript\]

次の例では、1 かたまりのメモリのサイズをバイト単位で表示します。

```javascript
alert( Math.pow( 2, document.MemorySize ) );
```

## バージョン

EmEditor Professional Version 17.8 以上で利用できます。

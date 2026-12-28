# Stderr メソッド (Editor オブジェクト)

文字列を標準エラー出力に出力します。

### \[JavaScript\]

```javascript
editor.Stderr( str );
```

### \[VBScript\]

```vbscript
editor.Stderr str
```

## パラメーター

`str`

標準エラー出力に出力する文字列を指定します。

## 例

### \[JavaScript\]

次の例では、標準エラー出力にメッセージを書き込みます。バッチ ファイルからマクロを実行する場合に便利です。

```javascript
editor.Stderr( "The file is empty.\r\n" );
```

## バージョン

EmEditor Professional Version 22.5 以上で利用できます。

# Version プロパティ (Editor オブジェクト)

現在実行している EmEditor のバージョンを表す文字列を取得します。

### \[JavaScript\]

```javascript
strVersion = editor.Version;
```

### \[VBScript\]

```vbscript
strVersion = editor.Version
```

## 解説

値は、「26.5.3」のような文字列です。数値と比較するには、`parseInt( editor.Version, 10 )` を使用します。

## 例

### \[JavaScript\]

次の例では、EmEditor のバージョンが 26 より古い場合にメッセージを表示します。

```javascript
if( parseInt( editor.Version, 10 ) < 26 ) {
	alert( "Please update EmEditor." );
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。

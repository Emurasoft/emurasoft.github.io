# KeepRunning プロパティ (Shell オブジェクト)

V8 を使用中、マクロを継続して実行するかどうかのフラグを取得または設定します。

### \[JavaScript\]

```javascript
b = shell.KeepRunning;
shell.KeepRunning = b;
```

### \[VBScript\]

```vbscript
b = shell.KeepRunning
shell.KeepRunning = b
```

## 解説

V8 のマクロは、`fetch` や `setTimeout` などの非同期関数が完了していなくても、通常は最後の行を実行すると終了します。このような関数を呼び出す前にこのプロパティを true に設定し、処理が終わったら false に設定してください。true のままにすると、\[マクロ\] メニューの [\[停止\]](../../cmd/macros/macro_stop) を選択するまで、マクロは終了しません。

このプロパティは、JScript と VBScript のマクロには影響しません。

## 例

### \[JavaScript\]

次の例では、1 秒間待ってから文字列を挿入します。

```javascript
#language = "V8"
shell.KeepRunning = true;
setTimeout( function() {
	document.write( "Hello!" );
	shell.KeepRunning = false;
}, 1000 );
```

## バージョン

EmEditor Professional Version 23.1 以上で利用できます。

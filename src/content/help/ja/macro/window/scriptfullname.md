# ScriptFullName プロパティ (Window オブジェクト)

現在実行しているマクロの完全パスと名前を取得します。

### \[JavaScript\]

```javascript
str = ScriptFullName;
```

### \[VBScript\]

```vbscript
str = ScriptFullName
```

## 例

### \[JavaScript\]

次の例では、実行中のマクロがあるフォルダーを表示します。

```javascript
str = ScriptFullName;
alert( str.substr( 0, str.lastIndexOf( "\\" ) ) );
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。

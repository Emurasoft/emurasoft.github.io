# ExecuteCommandByID メソッド (Editor オブジェクト)

EmEditor のコマンドを整数の ID で指定して実行します。

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID( nID );
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID nID
```

## パラメーター

`nID`

実行したいコマンドを整数の ID で指定します。利用できるコマンドの一覧は、 [コマンド リファレンス](../../cmd/index) を参照してください。すべてのコマンドが利用できないことがあります。その場合、ExecuteCommandByID の利用はサポートの対象外になることがあります。

すべてのコマンドの ID については、[コマンド ID の一覧](../../plugin/cmdid/list)を参照してください。

## 例

### \[JavaScript\]

次の例では、ウィンドウの幅で行を分割します。このコマンドの ID は 4379 です。

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4379 );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。

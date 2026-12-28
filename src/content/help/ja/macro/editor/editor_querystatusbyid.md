# QueryStatusByID メソッド (Editor オブジェクト)

EmEditor のコマンドが実行できるかどうか、またチェックされているかどうかを取得します。

### \[JavaScript\]

```javascript
nStatus = editor.QueryStatusByID( nID );
```

### \[VBScript\]

```vbscript
nStatus = editor.QueryStatusByID( nID )
```

## パラメーター

`nID`

状態を取得したいコマンドを整数の ID で指定します。利用できるコマンドの一覧は、 [コマンド リファレンス](../../cmd/index) を参照してください。すべてのコマンドが利用できないことがあります。その場合、QueryStatusByID の利用はサポートの対象外になることがあります。

## 戻り値

次の組み合わせになります。

|     |     |
| --- | --- |
| eeStatusEnabled | コマンドが有効です。 |
| eeStatusLatched | コマンドがチェックされた状態になっています。 |

## 例

### \[JavaScript\]

次の例では、行の折り返しがオンの場合に、オフにします。\[折り返さない\] コマンドの ID は 4208 です。

```javascript
if( !( editor.QueryStatusByID( 4208 ) & eeStatusLatched ) ) {
	editor.ExecuteCommandByID( 4208 );
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。

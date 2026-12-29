# KeyboardItem オブジェクト

このオブジェクトは、構成のショートカット キーの 1 つを表します。取得するには、[`KeyboardList` コレクション](../keyboard_list/index)を使用します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`Command`](command) | コマンド ID を指定します。 |
| [`Flags`](flags) | Ctrl や Shift など、同時に押すキーと、`Key` が仮想キー コードかどうかを指定します。 |
| [`Key`](key) | キーを仮想キー コードまたは文字コードで指定します。 |

## 例

### \[JavaScript\]

次の例では、最初のショートカット キーのキーとコマンドの番号を表示します。

```javascript
item = document.Config.Keyboard.List.Item( 1 );
alert( item.Key + ", " + item.Command );
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
command
flags
key
```

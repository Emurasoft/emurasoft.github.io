# Point オブジェクト

このオブジェクトは、文書内の位置を表します。[`LogicalToView`](../document/logicaltoview)、[`SerialToLogical`](../document/serialtological)、[`ViewToLogical`](../document/viewtological) の各メソッドが、このオブジェクトを返します。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`x`](x) | Point オブジェクトの 1 から始まる水平方向の (または文字) 位置を表現します。 |
| [`y`](y) | Point オブジェクトの 1 から始まる垂直方向の (または行) 位置を表現します。 |

## 例

### \[JavaScript\]

次の例では、文書の 10 番目の文字の位置を表示します。

```javascript
pt = document.SerialToLogical( 10 );
alert( "Line " + pt.y + ", character " + pt.x );
```

## バージョン

EmEditor Professional Version 17.0 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
x
y
```

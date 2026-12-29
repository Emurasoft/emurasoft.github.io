# Point 物件

此物件是文件中的一個位置。[`LogicalToView`](../document/logicaltoview)、[`SerialToLogical`](../document/serialtological) 和 [`ViewToLogical`](../document/viewtological) 方法會傳回此物件。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`x`](x) | 代表 Point 物件以 1 為基準的水平（或字元）位置。 |
| [`y`](y) | 代表 Point 物件以 1 為基準的垂直（或行）位置。 |

## 範例

### \[JavaScript\]

以下範例會顯示文件中第 10 個字元的位置。

```javascript
pt = document.SerialToLogical( 10 );
alert( "Line " + pt.y + ", character " + pt.x );
```

## 版本

支援 EmEditor 17.0 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
x
y
```

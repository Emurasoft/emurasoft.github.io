# Style プロパティ (DisplayItem オブジェクト)

太字や下線など、文字のスタイルを指定します。

### \[JavaScript\]

```javascript
n = item.Style;
item.Style = n;
```

### \[VBScript\]

```vbscript
n = item.Style
item.Style = n
```

## 注意

nStyle パラメーターは次の値のいずれかになります。

|     |     |
| --- | --- |
| 0 | 標準 |
| 1 | 下線 |
| 2 | 太字 |
| 3 | 斜体 |
| 4 | 波線 |
| 5 | 点線 |
| 6 | 太線 |

## 例

### \[JavaScript\]

次の例では、URL に下線を付けます。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorURL ).Style = 1;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

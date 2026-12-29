# TextMode プロパティ (DisplayItem オブジェクト)

文字に、このアイテムの色、既定の色、透明 (独自の色なし) のどれを使用するかを指定します。

### \[JavaScript\]

```javascript
nMode = item.TextMode;
item.TextMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.TextMode
item.TextMode = nMode
```

## 注

nMode パラメーターは以下の数値のいずれかになります。

|     |     |
| --- | --- |
| 0 | カスタム |
| 1 | 既定 |
| 2 | 透明 |

## 例

### \[JavaScript\]

次の例では、選択した文字列が、選択する前の文字色のまま表示されるように設定します。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorSelection ).TextMode = 2;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

# BackMode プロパティ (DisplayItem オブジェクト)

背景に、このアイテムの色、既定の色、透明のどれを使用するかを指定します。

### \[JavaScript\]

```javascript
nMode = item.BackMode;
item.BackMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.BackMode
item.BackMode = nMode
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

次の例では、コメントの背景を透明にします。

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).BackMode = 2;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

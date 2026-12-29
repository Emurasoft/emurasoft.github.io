# Mark プロパティ (Config オブジェクト)

[MarkProp オブジェクト](../mark_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Mark;
```

### \[VBScript\]

```vbscript
Set obj = object.Mark
```

## 例

### \[JavaScript\]

次の例では、空白とタブの記号を表示します。

```javascript
cfg = document.Config;
cfg.Mark.ShowSpaces = true;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

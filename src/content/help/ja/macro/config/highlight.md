# Highlight プロパティ (Config オブジェクト)

[HighlightProp オブジェクト](../highlight_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Highlight;
```

### \[VBScript\]

```vbscript
Set obj = object.Highlight
```

## 例

### \[JavaScript\]

次の例では、強調表示する単語を追加します。

```javascript
cfg = document.Config;
cfg.Highlight.Enabled = true;
cfg.Highlight.List.Add( "TODO", 0, true, false, false, true, false, false );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

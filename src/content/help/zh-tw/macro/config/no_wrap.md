# NoWrap 屬性 (Config 物件)

檢索 [NoWrapProp 物件](../no_wrap_prop/index)。

### \[JavaScript\]

```javascript
obj = object.NoWrap;
```

### \[VBScript\]

```vbscript
Set obj = object.NoWrap
```

## 範例

### \[JavaScript\]

以下範例會新增不在行尾拆開的單字。

```javascript
cfg = document.Config;
cfg.NoWrap.Enabled = true;
cfg.NoWrap.List.Add( "New York", true );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

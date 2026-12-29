# Keyboard 屬性 (Config 物件)

檢索 [KeyboardProp 物件](../keyboard_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Keyboard;
```

### \[VBScript\]

```vbscript
Set obj = object.Keyboard
```

## 範例

### \[JavaScript\]

以下範例會將 Ctrl+Shift+F11 指派給「另存新檔」命令。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

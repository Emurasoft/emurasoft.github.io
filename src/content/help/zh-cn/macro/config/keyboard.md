# Keyboard 属性 (Config 对象)

检索 [KeyboardProp 对象](../keyboard_prop/index)。

### \[JavaScript\]

```javascript
obj = object.Keyboard;
```

### \[VBScript\]

```vbscript
Set obj = object.Keyboard
```

## 示例

### \[JavaScript\]

下面的示例将 Ctrl+Shift+F11 分配给 **另存为** 命令。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

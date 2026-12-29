# Keyboard プロパティ (Config オブジェクト)

[KeyboardProp オブジェクト](../keyboard_prop/index) を取得します。

### \[JavaScript\]

```javascript
obj = object.Keyboard;
```

### \[VBScript\]

```vbscript
Set obj = object.Keyboard
```

## 例

### \[JavaScript\]

次の例では、\[名前を付けて保存\] コマンドに Ctrl+Shift+F11 を割り当てます。

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

# Keyboard 속성 (Config 개체)

[KeyboardProp 개체](../keyboard_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Keyboard;
```

### \[VBScript\]

```vbscript
Set obj = object.Keyboard
```

## 예시

### \[JavaScript\]

다음 예시는 **다른 이름으로 저장** 명령에 Ctrl+Shift+F11을 할당합니다.

```javascript
cfg = document.Config;
cfg.Keyboard.List.Add( 0x7A, eeVirtualKey | eeCtrl | eeShift, 4100 );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

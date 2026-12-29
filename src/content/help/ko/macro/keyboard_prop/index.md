# KeyboardProp 개체

이 개체에는 **구성 속성**의 [**키보드** 페이지](../../dlg/properties/keyboard/index) 설정이 들어 있습니다. 이 개체를 가져오려면 [`Config` 개체](../config/index)의 [`Keyboard`](../config/keyboard) 속성을 사용합니다. 설정을 변경한 후에는 [`Save` 메서드](../config/save)를 호출합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`List`](list) | [`KeyboardList` 컬렉션](../keyboard_list/index)을 검색합니다. |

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

```{toctree}
:hidden:
:maxdepth: 1
list
```

# KeyboardItem 개체

이 개체는 구성의 바로 가기 키 중 하나입니다. 이 개체를 가져오려면 [`KeyboardList` 컬렉션](../keyboard_list/index)을 사용합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Command`](command) | 명령 ID를 지정합니다. |
| [`Flags`](flags) | Ctrl, Shift와 같이 함께 누르고 있을 키와, `Key`가 가상 키 코드인지 여부를 지정합니다. |
| [`Key`](key) | 키를 가상 키 코드 또는 문자 코드로 지정합니다. |

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 바로 가기 키의 키와 명령 번호를 표시합니다.

```javascript
item = document.Config.Keyboard.List.Item( 1 );
alert( item.Key + ", " + item.Command );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
command
flags
key
```
